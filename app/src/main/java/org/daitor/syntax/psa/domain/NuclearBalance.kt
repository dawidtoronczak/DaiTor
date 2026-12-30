package org.daitor.syntax.psa.domain

/** Pure domain validation for nuclear transitions; no chemistry is inferred from these operators. */
data class Nuclide(val atomicNumber: Int, val massNumber: Int) {
    val neutronNumber: Int get() = massNumber - atomicNumber

    init {
        require(atomicNumber > 0) { "Liczba protonów musi być dodatnia." }
        require(massNumber >= atomicNumber) { "Liczba masowa nie może być mniejsza od Z." }
    }
}

enum class DecayMode { ALPHA, BETA_MINUS, BETA_PLUS, ELECTRON_CAPTURE, GAMMA }

object NuclearBalance {
    fun expectedDaughter(parent: Nuclide, mode: DecayMode): Nuclide = when (mode) {
        DecayMode.ALPHA -> Nuclide(parent.atomicNumber - 2, parent.massNumber - 4)
        DecayMode.BETA_MINUS -> Nuclide(parent.atomicNumber + 1, parent.massNumber)
        DecayMode.BETA_PLUS, DecayMode.ELECTRON_CAPTURE ->
            Nuclide(parent.atomicNumber - 1, parent.massNumber)
        DecayMode.GAMMA -> parent
    }

    fun validate(parent: Nuclide, daughter: Nuclide, mode: DecayMode): Boolean =
        expectedDaughter(parent, mode) == daughter
}
