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

class MainActivity : Activity() {
    private val allowedExternalHosts = setOf("chatgpt.com", "github.com")

    private inner class SyntaxNativeBridge {
        @JavascriptInterface
        fun openExternal(rawUrl: String) {
            val uri = runCatching { Uri.parse(rawUrl) }.getOrNull() ?: return
            if (uri.scheme != "https" || uri.host !in allowedExternalHosts || uri.userInfo != null) return
            runOnUiThread {
                runCatching { startActivity(Intent(Intent.ACTION_VIEW, uri)) }
            }
        }

        @JavascriptInterface
        fun shareContext(context: String) {
            if (context.isBlank()) return
            val safeText = context.take(12000)
            runOnUiThread {
                val send = Intent(Intent.ACTION_SEND).apply {
                    type = "text/plain"
                    putExtra(Intent.EXTRA_TEXT, safeText)
                }
                startActivity(Intent.createChooser(send, "Przekaż kontekst SYNTAX"))
            }
        }
    }

    private lateinit var syntaxView: WebView
    private lateinit var assetLoader: WebViewAssetLoader

    @Suppress("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        syntaxView = WebView(this).apply {
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = false
            settings.allowContentAccess = false
            addJavascriptInterface(SyntaxNativeBridge(), "SyntaxNativeBridge")
            webViewClient = object : WebViewClient() {
                override fun shouldInterceptRequest(
                    view: WebView,
                    request: WebResourceRequest
                ) = assetLoader.shouldInterceptRequest(request.url)

                override fun shouldOverrideUrlLoading(
                    view: WebView,
                    request: WebResourceRequest
                ): Boolean {
                    val uri = request.url
                    if (uri.host == "appassets.androidplatform.net" && uri.scheme == "https") return false
                    if (uri.scheme == "https" && uri.host in allowedExternalHosts && uri.userInfo == null) {
                        runCatching { startActivity(Intent(Intent.ACTION_VIEW, uri)) }
                    }
                    return true
                }
            }
            webChromeClient = WebChromeClient()
            isVerticalScrollBarEnabled = true
            isHorizontalScrollBarEnabled = false
        }

        setContentView(syntaxView)
        if (savedInstanceState == null) {
            syntaxView.loadUrl("https://appassets.androidplatform.net/assets/syntax/index.html")
        } else {
            syntaxView.restoreState(savedInstanceState)
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        syntaxView.saveState(outState)
        super.onSaveInstanceState(outState)
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        if (::syntaxView.isInitialized && syntaxView.canGoBack()) {
            syntaxView.goBack()
        } else {
            super.onBackPressed()
        }
    }

    override fun onDestroy() {
        if (::syntaxView.isInitialized) {
            syntaxView.destroy()
        }
        super.onDestroy()
    }
}
