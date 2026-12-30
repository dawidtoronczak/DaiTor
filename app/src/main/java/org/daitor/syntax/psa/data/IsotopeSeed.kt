package org.daitor.syntax.psa.data

/**
 * Small validation set of well-known nuclei, not a complete isotope catalogue.
 * Half-lives are intentionally left null until imported with evaluated source provenance.
 */
object IsotopeSeed {
    val isotopes = listOf(
        IsotopeEntity("He-4", "He", 2, 4, 2, "stable"),
        IsotopeEntity("O-16", "O", 8, 16, 8, "stable"),
        IsotopeEntity("Ca-40", "Ca", 20, 40, 20, "stable"),
        IsotopeEntity("Ca-48", "Ca", 20, 48, 28, "stable"),
        IsotopeEntity("Ni-48", "Ni", 28, 48, 20, "radioactive"),
        IsotopeEntity("Ni-78", "Ni", 28, 78, 50, "radioactive"),
        IsotopeEntity("Sn-100", "Sn", 50, 100, 50, "radioactive"),
        IsotopeEntity("Sn-132", "Sn", 50, 132, 82, "radioactive"),
        IsotopeEntity("Pb-208", "Pb", 82, 208, 126, "stable")
    )
}
