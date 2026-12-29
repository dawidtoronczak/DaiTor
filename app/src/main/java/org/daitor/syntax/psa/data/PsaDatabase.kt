package org.daitor.syntax.psa.data

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase

@Database(
    entities = [ElementEntity::class, IsotopeEntity::class, MaterialEntity::class, RelationEntity::class],
    version = 1,
    exportSchema = true
)
abstract class PsaDatabase : RoomDatabase() {
    abstract fun psaDao(): PsaDao

    companion object {
        @Volatile private var INSTANCE: PsaDatabase? = null

        fun getInstance(context: Context): PsaDatabase =
            INSTANCE ?: synchronized(this) {
                INSTANCE ?: Room.databaseBuilder(
                    context.applicationContext,
                    PsaDatabase::class.java,
                    "syntax_psa.db"
                ).build().also { INSTANCE = it }
            }
    }
}
