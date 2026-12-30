package org.daitor.syntax.psa.data

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class IsotopeSeedTest {
    @Test fun everySeedRecordBalancesMassNumber() {
        assertEquals(9, IsotopeSeed.isotopes.size)
        assertTrue(IsotopeSeed.isotopes.all { it.neutronNumber == it.massNumber - it.atomicNumber })
    }

    @Test fun everyIsotopePointsToAnElementInThePeriodicSeed() {
        val symbols = PeriodicTableSeed.elements.map { it.symbol }.toSet()
        assertTrue(IsotopeSeed.isotopes.all { it.elementSymbol in symbols })
    }

    @Test fun includesPb208AsStableDoubleMagicEndpoint() {
        val lead = IsotopeSeed.isotopes.first { it.nuclideId == "Pb-208" }
        assertEquals(82, lead.atomicNumber)
        assertEquals(126, lead.neutronNumber)
        assertEquals("stable", lead.stability)
    }
}
