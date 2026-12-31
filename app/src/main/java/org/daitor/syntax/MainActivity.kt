package org.daitor.syntax

import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.webkit.WebViewAssetLoader
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream
import java.util.UUID

class MainActivity : Activity() {
    private lateinit var syntaxView: WebView
    private lateinit var assetLoader: WebViewAssetLoader
    private val pendingShares = mutableListOf<JSONObject>()
    private var pageReady = false
    private val sharedFilesDir: File by lazy { File(filesDir, "astro-share").apply { mkdirs() } }

    @Suppress("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        sharedFilesDir
        assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .addPathHandler("/shared/", WebViewAssetLoader.InternalStoragePathHandler(this, sharedFilesDir))
            .build()
        syntaxView = WebView(this).apply {
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = false
            settings.allowContentAccess = false
            addJavascriptInterface(DaoShareBridge(), "DAOAndroid")
            webViewClient = object : WebViewClient() {
                override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest) =
                    assetLoader.shouldInterceptRequest(request.url)
                override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                    val uri = request.url
                    if (uri.scheme == "https" && uri.host in setOf("chatgpt.com", "www.chatgpt.com")) {
                        startActivity(Intent(Intent.ACTION_VIEW, uri))
                        return true
                    }
                    return uri.host != "appassets.androidplatform.net"
                }
                override fun onPageStarted(view: WebView, url: String, favicon: android.graphics.Bitmap?) {
                    pageReady = false
                }
                override fun onPageFinished(view: WebView, url: String) {
                    super.onPageFinished(view, url)
                    pageReady = true
                    dispatchPendingShares()
                }
            }
            webChromeClient = WebChromeClient()
            isVerticalScrollBarEnabled = true
            isHorizontalScrollBarEnabled = false
        }
        setContentView(syntaxView)
        if (savedInstanceState == null) syntaxView.loadUrl("https://appassets.androidplatform.net/assets/syntax/index.html")
        else syntaxView.restoreState(savedInstanceState)
        receiveShareIntent(intent)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        receiveShareIntent(intent)
        dispatchPendingShares()
    }

    private fun receiveShareIntent(incoming: Intent?) {
        if (incoming?.action != Intent.ACTION_SEND) return
        val mimeType = incoming.type ?: "text/plain"
        val payload = JSONObject().put("schema", "SYNTAX-ASTRO-SHARE/1.0")
            .put("receivedAt", System.currentTimeMillis()).put("mimeType", mimeType).put("source", "Android Share")
        val sharedText = incoming.getCharSequenceExtra(Intent.EXTRA_TEXT)?.toString()?.take(MAX_SHARED_TEXT_CHARS)
        if (!sharedText.isNullOrBlank()) payload.put("text", sharedText)
        val stream = incoming.getParcelableExtra<Uri>(Intent.EXTRA_STREAM)
        if (stream != null && mimeType.startsWith("image/")) {
            val imported = copySharedImage(stream, mimeType)
            if (imported != null) payload.put("imageUrl", "https://appassets.androidplatform.net/shared/$imported")
            else payload.put("imageImportError", "Nie udało się bezpiecznie odczytać obrazu (limit 20 MB).")
        }
        if (payload.has("text") || payload.has("imageUrl") || payload.has("imageImportError")) pendingShares.add(payload)
    }

    private fun copySharedImage(uri: Uri, mimeType: String): String? {
        val extension = android.webkit.MimeTypeMap.getSingleton().getExtensionFromMimeType(mimeType)
            ?.takeIf { it.matches(Regex("[A-Za-z0-9]{1,8}")) } ?: "img"
        val fileName = "\${UUID.randomUUID()}.$extension"
        val destination = File(sharedFilesDir, fileName)
        return try {
            val input = contentResolver.openInputStream(uri) ?: return null
            input.use { source ->
                FileOutputStream(destination).use { output ->
                    val buffer = ByteArray(DEFAULT_BUFFER_SIZE)
                    var total = 0L
                    while (true) {
                        val count = source.read(buffer)
                        if (count < 0) break
                        total += count
                        if (total > MAX_SHARED_IMAGE_BYTES) { destination.delete(); return null }
                        output.write(buffer, 0, count)
                    }
                }
            }
            fileName
        } catch (_: Exception) { destination.delete(); null }
    }

    private fun dispatchPendingShares() {
        if (!::syntaxView.isInitialized || !pageReady || pendingShares.isEmpty()) return
        val batch = pendingShares.toList()
        pendingShares.clear()
        batch.forEach { payload ->
            val json = JSONObject.quote(payload.toString())
            syntaxView.evaluateJavascript("window.dispatchEvent(new CustomEvent('syntax:share', { detail: JSON.parse($json) }));", null)
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        syntaxView.saveState(outState)
        super.onSaveInstanceState(outState)
    }
    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        if (::syntaxView.isInitialized && syntaxView.canGoBack()) syntaxView.goBack() else super.onBackPressed()
    }
    override fun onDestroy() {
        if (::syntaxView.isInitialized) syntaxView.destroy()
        super.onDestroy()
    }
    private inner class DaoShareBridge {
        @JavascriptInterface
        fun openChatGPT() {
            runOnUiThread {
                startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://chatgpt.com")))
            }
        }

        @JavascriptInterface
        fun shareText(text: String) {
            if (text.isBlank() || text.length > MAX_SHARED_TEXT_CHARS) return
            runOnUiThread {
                val share = Intent(Intent.ACTION_SEND).apply {
                    type = "text/plain"
                    putExtra(Intent.EXTRA_TEXT, text)
                }
                startActivity(Intent.createChooser(share, "Przekaż kontekst DAO"))
            }
        }
    }

    private companion object {
        const val MAX_SHARED_IMAGE_BYTES = 20L * 1024L * 1024L
        const val MAX_SHARED_TEXT_CHARS = 20000
    }
}
