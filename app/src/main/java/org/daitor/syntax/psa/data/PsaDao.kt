package org.daitor.syntax.psa.data

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import androidx.room.Transaction

@Dao
interface PsaDao {
    @Query("SELECT * FROM elements ORDER BY atomicNumber")
    suspend fun getElements(): List<ElementEntity>

    @Query("SELECT * FROM elements WHERE symbol = :symbol LIMIT 1")
    suspend fun getElement(symbol: String): ElementEntity?

    @Query("SELECT COUNT(*) FROM elements")
    suspend fun getElementCount(): Int

    @Query("SELECT * FROM elements WHERE groupNumber = :groupNumber ORDER BY atomicNumber")
    suspend fun getElementsByGroup(groupNumber: Int): List<ElementEntity>

    @Query("SELECT * FROM elements WHERE block = :block ORDER BY atomicNumber")
    suspend fun getElementsByBlock(block: String): List<ElementEntity>

    @Query("SELECT * FROM elements WHERE symbol LIKE '%' || :query || '%' OR namePl LIKE '%' || :query || '%' ORDER BY atomicNumber")
    suspend fun searchElements(query: String): List<ElementEntity>

    @Query("SELECT * FROM isotopes ORDER BY atomicNumber, massNumber")
    suspend fun getIsotopes(): List<IsotopeEntity>

    @Query("SELECT COUNT(*) FROM isotopes")
    suspend fun getIsotopeCount(): Int

    @Query("SELECT COUNT(*) FROM materials")
    suspend fun getMaterialCount(): Int

    @Query("SELECT COUNT(*) FROM relations")
    suspend fun getRelationCount(): Int

    @Query("SELECT * FROM isotopes WHERE elementSymbol = :symbol ORDER BY massNumber")
    suspend fun getIsotopesForElement(symbol: String): List<IsotopeEntity>

    @Query("SELECT * FROM materials ORDER BY formula")
    suspend fun getMaterials(): List<MaterialEntity>

    @Query("SELECT * FROM relations ORDER BY sourceId, relationType")
    suspend fun getRelations(): List<RelationEntity>

    @Query("SELECT * FROM relations WHERE sourceId = :nodeId OR targetId = :nodeId")
    suspend fun getRelationsFor(nodeId: String): List<RelationEntity>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertElements(items: List<ElementEntity>)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertIsotopes(items: List<IsotopeEntity>)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertMaterials(items: List<MaterialEntity>)

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertRelations(items: List<RelationEntity>)

    @Transaction
    suspend fun seedInitialData() {
        insertElements(PeriodicTableSeed.elements)
        insertIsotopes(IsotopeSeed.isotopes)
        insertMaterials(GaaSeed.materials)
        insertRelations(GaaSeed.relations)
    }
}
