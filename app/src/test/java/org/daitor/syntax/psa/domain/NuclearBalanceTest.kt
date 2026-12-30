package org.daitor.syntax.psa.domain

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class NuclearBalanceTest {
    @Test fun thorium232AlphaDaughterIsRadium228() {
        assertEquals(Nuclide(88, 228), NuclearBalance.expectedDaughter(Nuclide(90, 232), DecayMode.ALPHA))
    }

    @Test fun betaMinusRaisesProtonNumberWithoutChangingMassNumber() {
        assertEquals(Nuclide(91, 232), NuclearBalance.expectedDaughter(Nuclide(90, 232), DecayMode.BETA_MINUS))
    }

    @Test fun gammaDoesNotChangeNuclideIdentity() {
        val thorium = Nuclide(90, 232)
        assertTrue(NuclearBalance.validate(thorium, thorium, DecayMode.GAMMA))
    }
}
