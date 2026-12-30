package org.daitor.syntax.psa.data

import android.webkit.JavascriptInterface
import android.webkit.WebView
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import org.daitor.syntax.psa.domain.NuclearShellNumbers

/**
 * Narrow, read-only bridge from the local WebView UI to the PSA Room database.
 * Only static event names are interpolated into evaluated JavaScript.
 */
class PsaJavascriptBridge(
    private val webView: WebView,
    private val scope: CoroutineScope,
    private val dao: PsaDao
) {
    @JavascriptInterface
    fun loadSnapshot() {
        loadElements()
        loadIsotopes()
        loadMaterials()
        loadRelations()
    }

    @JavascriptInterface
    fun loadElements() {
        scope.launch {
            val rows = withContext(Dispatchers.IO) { dao.getElements() }
            val payload = JSONArray()
            rows.forEach { item ->
                payload.put(JSONObject().apply {
                    put("symbol", item.symbol)
                    put("namePl", item.namePl)
                    put("atomicNumber", item.atomicNumber)
                    put("groupNumber", item.groupNumber ?: JSONObject.NULL)
                    put("periodNumber", item.periodNumber)
                    put("block", item.block)
                    put("category", item.category)
                    put("electronConfiguration", item.electronConfiguration)
                    put("configurationEvidence", item.evidenceLevel)
                    put("sourceUri", item.sourceUri)
                })
            }
            dispatch("syntax-psa-elements", payload)
        }
    }

    @JavascriptInterface
    fun loadIsotopes() {
        scope.launch {
            val rows = withContext(Dispatchers.IO) { dao.getIsotopes() }
            val payload = JSONArray()
            rows.forEach { item ->
                payload.put(JSONObject().apply {
                    put("nuclideId", item.nuclideId)
                    put("elementSymbol", item.elementSymbol)
                    put("atomicNumber", item.atomicNumber)
                    put("massNumber", item.massNumber)
                    put("neutronNumber", item.neutronNumber)
                    put("stability", item.stability)
                    put("halfLifeSeconds", item.halfLifeSeconds ?: JSONObject.NULL)
                    put("evidenceLevel", item.evidenceLevel)
                    put("magicProtonNumber", NuclearShellNumbers.isMagicProtonNumber(item.atomicNumber))
                    put("magicNeutronNumber", NuclearShellNumbers.isMagicNeutronNumber(item.neutronNumber))
                    put("doublyMagic", NuclearShellNumbers.isDoublyMagic(
                        org.daitor.syntax.psa.domain.Nuclide(item.atomicNumber, item.massNumber)
                    ))
                })
            }
            dispatch("syntax-psa-isotopes", payload)
        }
    }

    @JavascriptInterface
    fun loadMaterials() {
        scope.launch {
            val rows = withContext(Dispatchers.IO) { dao.getMaterials() }
            val payload = JSONArray()
            rows.forEach { item ->
                payload.put(JSONObject().apply {
                    put("materialId", item.materialId)
                    put("formula", item.formula)
                    put("displayNamePl", item.displayNamePl)
                    put("materialClass", item.materialClass)
                    put("structureType", item.structureType)
                    put("hazard", item.hazard)
                    put("notesPl", item.notesPl)
                })
            }
            dispatch("syntax-psa-materials", payload)
        }
    }

    @JavascriptInterface
    fun loadRelations() {
        scope.launch {
            val rows = withContext(Dispatchers.IO) { dao.getRelations() }
            val payload = JSONArray()
            rows.forEach { item ->
                payload.put(JSONObject().apply {
                    put("relationId", item.relationId)
                    put("sourceId", item.sourceId)
                    put("targetId", item.targetId)
                    put("relationType", item.relationType)
                    put("evidenceLevel", item.evidenceLevel)
                    put("descriptionPl", item.descriptionPl)
                })
            }
            dispatch("syntax-psa-relations", payload)
        }
    }

    private fun dispatch(eventName: String, payload: JSONArray) {
        webView.post {
            webView.evaluateJavascript(
                "window.dispatchEvent(new CustomEvent('$eventName', { detail: $payload }));",
                null
            )
        }
    }
}
