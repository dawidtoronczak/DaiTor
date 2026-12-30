package org.daitor.syntax.psa.data

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import androidx.room.migration.Migration
import androidx.sqlite.db.SupportSQLiteDatabase

@Database(
    entities = [ElementEntity::class, IsotopeEntity::class, MaterialEntity::class, RelationEntity::class],
    version = 2,
    exportSchema = true
)
abstract class PsaDatabase : RoomDatabase() {
    abstract fun psaDao(): PsaDao

    companion object {
        private val MIGRATION_1_2 = object : Migration(1, 2) {
            override fun migrate(db: SupportSQLiteDatabase) {
                db.execSQL("ALTER TABLE elements ADD COLUMN sourceUri TEXT NOT NULL DEFAULT ''")
            }
        }

        @Volatile private var INSTANCE: PsaDatabase? = null

        fun getInstance(context: Context): PsaDatabase =
            INSTANCE ?: synchronized(this) {
                INSTANCE ?: Room.databaseBuilder(
                    context.applicationContext,
                    PsaDatabase::class.java,
                    "syntax_psa.db"
                ).addMigrations(MIGRATION_1_2).build().also { INSTANCE = it }
            }
    }
}
