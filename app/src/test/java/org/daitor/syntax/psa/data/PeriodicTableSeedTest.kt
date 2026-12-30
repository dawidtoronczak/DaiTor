package org.daitor.syntax.psa.data

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertTrue
import org.junit.Test

class PeriodicTableSeedTest {
    @Test fun containsExactly118RecognizedElements() {
        assertEquals(118, PeriodicTableSeed.elements.size)
        assertEquals(118, PeriodicTableSeed.elements.map { it.atomicNumber }.toSet().size)
        assertEquals((1..118).toSet(), PeriodicTableSeed.elements.map { it.atomicNumber }.toSet())
    }

    @Test fun symbolsAreUniqueAndElectronConfigurationsArePresent() {
        assertEquals(118, PeriodicTableSeed.elements.map { it.symbol }.toSet().size)
        assertTrue(PeriodicTableSeed.elements.all { it.electronConfiguration.isNotBlank() })
    }

    @Test fun germaniumAndArsenicKeepTheirPeriodicCoordinates() {
        val germanium = PeriodicTableSeed.elements.firstOrNull { it.symbol == "Ge" }
        val arsenic = PeriodicTableSeed.elements.firstOrNull { it.symbol == "As" }
        assertNotNull(germanium)
        assertNotNull(arsenic)
        assertEquals(32, germanium!!.atomicNumber)
        assertEquals(14, germanium.groupNumber)
        assertEquals(33, arsenic!!.atomicNumber)
        assertEquals(15, arsenic.groupNumber)
    }

    @Test fun superheavyElectronConfigurationsRetainPredictionGrade() {
        val flerovium = PeriodicTableSeed.elements.first { it.symbol == "Fl" }
        assertEquals(EvidenceLevel.PREDICTED, flerovium.evidenceLevel)
    }
}
