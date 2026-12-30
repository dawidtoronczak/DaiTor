package org.daitor.syntax.psa.domain

/** Conventional magic numbers in the nuclear shell model. */
object NuclearShellNumbers {
    val magicNumbers: Set<Int> = setOf(2, 8, 20, 28, 50, 82, 126)

    fun isMagicProtonNumber(z: Int): Boolean = z in magicNumbers
    fun isMagicNeutronNumber(n: Int): Boolean = n in magicNumbers

    fun isDoublyMagic(nuclide: Nuclide): Boolean =
        isMagicProtonNumber(nuclide.atomicNumber) &&
            isMagicNeutronNumber(nuclide.neutronNumber)
}
