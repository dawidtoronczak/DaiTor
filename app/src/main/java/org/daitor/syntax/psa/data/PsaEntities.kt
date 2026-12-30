package org.daitor.syntax.psa.data

import androidx.room.ColumnInfo
import androidx.room.Entity
import androidx.room.Index
import androidx.room.PrimaryKey

/** Evidence grades are deliberately explicit: measurements are not mixed with analogy. */
object EvidenceLevel {
    const val MEASURED = "measured"
    const val ESTABLISHED = "established"
    const val PREDICTED = "predicted"
    const val ANALOGY = "analogy"
    const val HYPOTHESIS = "hypothesis"
}

@Entity(tableName = "elements", indices = [Index(value = ["atomicNumber"], unique = true)])
data class ElementEntity(
    @PrimaryKey val symbol: String,
    val namePl: String,
    val atomicNumber: Int,
    val groupNumber: Int?,
    val periodNumber: Int,
    val block: String,
    val category: String,
    val electronConfiguration: String,
    /** Evidence grade for the electron configuration; superheavy predictions remain explicitly marked. */
    val evidenceLevel: String = EvidenceLevel.ESTABLISHED,
    @ColumnInfo(defaultValue = "''") val sourceUri: String = ""
)

@Entity(tableName = "isotopes", indices = [Index("elementSymbol"), Index(value = ["atomicNumber", "massNumber"], unique = true)])
data class IsotopeEntity(
    @PrimaryKey val nuclideId: String,
    val elementSymbol: String,
    val atomicNumber: Int,
    val massNumber: Int,
    val neutronNumber: Int,
    val stability: String,
    val halfLifeSeconds: Double? = null,
    val evidenceLevel: String = EvidenceLevel.ESTABLISHED
)

@Entity(tableName = "materials")
data class MaterialEntity(
    @PrimaryKey val materialId: String,
    val formula: String,
    val displayNamePl: String,
    val materialClass: String,
    val structureType: String,
    val hazard: String = "not_assessed",
    val notesPl: String = ""
)

@Entity(tableName = "relations", indices = [Index("sourceId"), Index("targetId"), Index("relationType")])
data class RelationEntity(
    @PrimaryKey val relationId: String,
    val sourceId: String,
    val targetId: String,
    val relationType: String,
    val evidenceLevel: String,
    val descriptionPl: String
)
