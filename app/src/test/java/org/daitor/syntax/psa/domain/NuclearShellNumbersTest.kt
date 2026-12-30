package org.daitor.syntax.psa.domain

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class NuclearShellNumbersTest {
    @Test fun recognizesConventionalMagicNumbers() {
        listOf(2, 8, 20, 28, 50, 82, 126).forEach {
            assertTrue(NuclearShellNumbers.isMagicProtonNumber(it))
            assertTrue(NuclearShellNumbers.isMagicNeutronNumber(it))
        }
    }

    @Test fun identifiesStableAndRadioactiveDoublyMagicExamples() {
        assertTrue(NuclearShellNumbers.isDoublyMagic(Nuclide(2, 4)))     // He-4
        assertTrue(NuclearShellNumbers.isDoublyMagic(Nuclide(8, 16)))    // O-16
        assertTrue(NuclearShellNumbers.isDoublyMagic(Nuclide(20, 48)))   // Ca-48
        assertTrue(NuclearShellNumbers.isDoublyMagic(Nuclide(28, 48)))   // Ni-48
        assertTrue(NuclearShellNumbers.isDoublyMagic(Nuclide(28, 78)))   // Ni-78
        assertTrue(NuclearShellNumbers.isDoublyMagic(Nuclide(50, 100)))  // Sn-100
        assertTrue(NuclearShellNumbers.isDoublyMagic(Nuclide(50, 132)))  // Sn-132
        assertTrue(NuclearShellNumbers.isDoublyMagic(Nuclide(82, 208)))  // Pb-208
    }

    @Test fun doesNotClassifyOrdinaryNuclideAsDoublyMagic() {
        assertFalse(NuclearShellNumbers.isDoublyMagic(Nuclide(6, 12)))
    }
}
