package org.daitor.syntax.psa.data

/** Initial, intentionally small and auditable Ge–As–O dataset. */
object GaaSeed {
    val elements = listOf(
        ElementEntity("Ge", "german", 32, 14, 4, "p", "metalloid_semiconductor", "[Ar] 3d10 4s2 4p2"),
        ElementEntity("As", "arsen", 33, 15, 4, "p", "metalloid_semiconductor", "[Ar] 3d10 4s2 4p3")
    )

    val materials = listOf(
        MaterialEntity(
            materialId = "compound:As2O3",
            formula = "As2O3",
            displayNamePl = "tlenek arsenu(III) (arszenik)",
            materialClass = "oxide",
            structureType = "polymorphic_solid; molecular_As4O6_units_in_arsenolite",
            hazard = "high_toxicity",
            notesPl = "Związek arsenu, nie etap przemiany germanu w arsen. Toksyczny; wpis wyłącznie informacyjny."
        ),
        MaterialEntity(
            materialId = "molecular:As4O6",
            formula = "As4O6",
            displayNamePl = "jednostka molekularna As4O6",
            materialClass = "molecular_oxide_cluster",
            structureType = "closed_molecular_cage",
            hazard = "high_toxicity",
            notesPl = "Jednostka molekularna opisywana dla arsenolitu; nie utożsamiać jej z dowolną fazą As2O3."
        )
    )

    val relations = listOf(
        RelationEntity(
            "gaa:ge-as:doping", "element:As", "element:Ge", "donor_doping",
            EvidenceLevel.ESTABLISHED,
            "Arsen może pełnić rolę domieszki donorowej w germanie; nie zmienia liczby protonów germanu."
        ),
        RelationEntity(
            "gaa:as-as2o3:oxide", "element:As", "compound:As2O3", "oxide_formation",
            EvidenceLevel.ESTABLISHED,
            "Arsen tworzy tlenek arsenu(III)."
        ),
        RelationEntity(
            "gaa:as2o3:as4o6:structure", "compound:As2O3", "molecular:As4O6", "molecular_structure",
            EvidenceLevel.ESTABLISHED,
            "As4O6 jest jednostką molekularną występującą w strukturze arsenolitu."
        ),
        RelationEntity(
            "gaa:ge-as:materials", "element:Ge", "element:As", "binary_material_research_axis",
            EvidenceLevel.ANALOGY,
            "Oś do dalszego katalogowania faz i materiałów Ge–As; nie jest ciągiem przemian pierwiastków."
        )
    )
}
