package org.daitor.syntax

import android.app.Activity
import android.os.Bundle
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.webkit.WebViewAssetLoader
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.daitor.syntax.psa.data.PsaDatabase
import org.daitor.syntax.psa.data.PsaDao
import org.daitor.syntax.psa.data.PsaJavascriptBridge

class MainActivity : Activity() {
    private val psaScope = CoroutineScope(SupervisorJob() + Dispatchers.Main.immediate)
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
                    return !(
                        uri.scheme == "https" &&
                            uri.host == "appassets.androidplatform.net" &&
                            uri.path?.startsWith("/assets/") == true
                    )
                }
            }
            webChromeClient = WebChromeClient()
            isVerticalScrollBarEnabled = true
            isHorizontalScrollBarEnabled = false
        }

        setContentView(syntaxView)
        val psaDao = PsaDatabase.getInstance(applicationContext).psaDao()
        syntaxView.addJavascriptInterface(
            PsaJavascriptBridge(syntaxView, psaScope, psaDao),
            "SyntaxPSA"
        )
        initializePsa(savedInstanceState, psaDao)
    }

    private fun initializePsa(savedInstanceState: Bundle?, dao: PsaDao) {
        psaScope.launch {
            withContext(Dispatchers.IO) {
                if (
                    dao.getElementCount() < 118 ||
                    dao.getIsotopeCount() < 9 ||
                    dao.getMaterialCount() < 2 ||
                    dao.getRelationCount() < 4
                ) {
                    dao.seedInitialData()
                }
            }
            if (savedInstanceState == null) {
                syntaxView.loadUrl("https://appassets.androidplatform.net/assets/syntax/index.html")
            } else {
                syntaxView.restoreState(savedInstanceState)
            }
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
        psaScope.cancel()
        if (::syntaxView.isInitialized) {
            syntaxView.destroy()
        }
        super.onDestroy()
    }
}
