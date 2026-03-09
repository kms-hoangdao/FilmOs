import { db } from "./database";
import { SCHEMA } from "./schema";

/**
 * Run database migrations
 * Creates all necessary tables if they don't exist
 * Also handles schema updates for existing tables
 */
export const runMigrations = () => {
  try {
    console.log("Running database migrations...");

    // Execute schema creation
    db.execSync(`
      ${SCHEMA.ROLLS}
      ${SCHEMA.PHOTOS}
    `);

    // Migration: Add asset_id column to photos table if it doesn't exist
    try {
      // Check if asset_id column exists
      const tableInfo = db.getAllSync(`PRAGMA table_info(photos)`);
      const hasAssetId = (tableInfo as any[]).some(
        (col: any) => col.name === "asset_id"
      );

      if (!hasAssetId) {
        console.log("Adding asset_id column to photos table...");
        db.execSync(`ALTER TABLE photos ADD COLUMN asset_id TEXT;`);
        console.log("asset_id column added successfully");
      }
    } catch (error) {
      console.error("Error adding asset_id column:", error);
      // Don't throw - this is non-critical for existing functionality
    }

    // Migration: Add aperture column to rolls table if it doesn't exist
    try {
      const rollsTableInfo = db.getAllSync(`PRAGMA table_info(rolls)`);
      const hasAperture = (rollsTableInfo as any[]).some(
        (col: any) => col.name === "aperture"
      );

      if (!hasAperture) {
        console.log("Adding aperture column to rolls table...");
        db.execSync(`ALTER TABLE rolls ADD COLUMN aperture TEXT;`);
        console.log("aperture column added successfully");
      }
    } catch (error) {
      console.error("Error adding aperture column:", error);
      // Don't throw - this is non-critical for existing functionality
    }

    // Migration: Add shutter_speed column to rolls table if it doesn't exist
    try {
      const rollsTableInfo = db.getAllSync(`PRAGMA table_info(rolls)`);
      const hasShutterSpeed = (rollsTableInfo as any[]).some(
        (col: any) => col.name === "shutter_speed"
      );

      if (!hasShutterSpeed) {
        console.log("Adding shutter_speed column to rolls table...");
        db.execSync(`ALTER TABLE rolls ADD COLUMN shutter_speed TEXT;`);
        console.log("shutter_speed column added successfully");
      }
    } catch (error) {
      console.error("Error adding shutter_speed column:", error);
      // Don't throw - this is non-critical for existing functionality
    }

    // Migration: Add location column to rolls table if it doesn't exist
    try {
      const rollsTableInfo = db.getAllSync(`PRAGMA table_info(rolls)`);
      const hasLocation = (rollsTableInfo as any[]).some(
        (col: any) => col.name === "location"
      );

      if (!hasLocation) {
        console.log("Adding location column to rolls table...");
        db.execSync(`ALTER TABLE rolls ADD COLUMN location TEXT;`);
        console.log("location column added successfully");
      }
    } catch (error) {
      console.error("Error adding location column:", error);
      // Don't throw - this is non-critical for existing functionality
    }

    // Migration: Add date_loaded column to rolls table if it doesn't exist
    try {
      const rollsTableInfo = db.getAllSync(`PRAGMA table_info(rolls)`);
      const hasShottingTime = (rollsTableInfo as any[]).some(
        (col: any) => col.name === "date_loaded"
      );

      if (!hasShottingTime) {
        console.log("Adding date_loaded column to rolls table...");
        db.execSync(`ALTER TABLE rolls ADD COLUMN date_loaded TEXT;`);
        console.log("date_loaded column added successfully");
      }
    } catch (error) {
      console.error("Error adding date_loaded column:", error);
      // Don't throw - this is non-critical for existing functionality
    }

    // Migration: Add note column to rolls table if it doesn't exist
    try {
      const rollsTableInfo = db.getAllSync(`PRAGMA table_info(rolls)`);
      const hasNote = (rollsTableInfo as any[]).some(
        (col: any) => col.name === "note"
      );

      if (!hasNote) {
        console.log("Adding note column to rolls table...");
        db.execSync(`ALTER TABLE rolls ADD COLUMN note TEXT;`);
        console.log("note column added successfully");
      }
    } catch (error) {
      console.error("Error adding note column:", error);
      // Don't throw - this is non-critical for existing functionality
    }

    // Migration: Combine film_brand and film_model into single 'name' column
    try {
      const rollsTableInfo = db.getAllSync(`PRAGMA table_info(rolls)`);
      const hasFilmBrand = (rollsTableInfo as any[]).some(
        (col: any) => col.name === "film_brand"
      );
      const hasFilmModel = (rollsTableInfo as any[]).some(
        (col: any) => col.name === "film_model"
      );
      const hasName = (rollsTableInfo as any[]).some(
        (col: any) => col.name === "name"
      );

      if ((hasFilmBrand || hasFilmModel) && !hasName) {
        console.log("Migrating film_brand and film_model to name column...");

        // Add name column
        db.execSync(`ALTER TABLE rolls ADD COLUMN name TEXT;`);

        // Combine film_brand and film_model into name
        db.execSync(`
          UPDATE rolls 
          SET name = TRIM(COALESCE(film_brand, '') || ' ' || COALESCE(film_model, ''))
          WHERE name IS NULL;
        `);

        // Create temp table with new schema
        db.execSync(`
          CREATE TABLE rolls_new (
            id TEXT PRIMARY KEY,
            name TEXT,
            iso INTEGER,
            total_exposures INTEGER,
            aperture TEXT,
            shutter_speed TEXT,
            location TEXT,
            date_loaded TEXT,
            note TEXT,
            created_at TEXT,
            updated_at TEXT
          );
        `);

        // Copy data to new table
        db.execSync(`
          INSERT INTO rolls_new (id, name, iso, total_exposures, aperture, shutter_speed, location, date_loaded, note, created_at, updated_at)
          SELECT id, name, iso, total_exposures, aperture, shutter_speed, location, date_loaded, note, created_at, updated_at
          FROM rolls;
        `);

        // Drop old table and rename new table
        db.execSync(`DROP TABLE rolls;`);
        db.execSync(`ALTER TABLE rolls_new RENAME TO rolls;`);

        console.log("Successfully migrated to name column");
      }
    } catch (error) {
      console.error("Error migrating to name column:", error);
      // Don't throw - this is non-critical for existing functionality
    }

    // Migration: Convert aperture from TEXT to REAL
    try {
      const rollsTableInfo = db.getAllSync(`PRAGMA table_info(rolls)`);
      const apertureColumn = (rollsTableInfo as any[]).find(
        (col: any) => col.name === "aperture"
      );

      if (apertureColumn && apertureColumn.type === "TEXT") {
        console.log("Converting aperture column from TEXT to REAL...");

        // Create temp table with new schema
        db.execSync(`
          CREATE TABLE rolls_temp (
            id TEXT PRIMARY KEY,
            name TEXT,
            iso INTEGER,
            aperture REAL,
            shutter_speed TEXT,
            location TEXT,
            date_loaded TEXT,
            note TEXT,
            created_at TEXT,
            updated_at TEXT
          );
        `);

        // Copy data, converting aperture from 'f/1.4' format to numeric 1.4
        db.execSync(`
          INSERT INTO rolls_temp (id, name, iso, aperture, shutter_speed, location, date_loaded, note, created_at, updated_at)
          SELECT 
            id, 
            name, 
            iso, 
            CASE 
              WHEN aperture IS NULL THEN NULL
              WHEN aperture LIKE 'f/%' THEN CAST(REPLACE(aperture, 'f/', '') AS REAL)
              ELSE CAST(aperture AS REAL)
            END as aperture,
            shutter_speed, 
            location, 
            date_loaded, 
            note, 
            created_at, 
            updated_at
          FROM rolls;
        `);

        // Drop old table and rename new table
        db.execSync(`DROP TABLE rolls;`);
        db.execSync(`ALTER TABLE rolls_temp RENAME TO rolls;`);

        console.log("Successfully converted aperture column to REAL");
      }
    } catch (error) {
      console.error("Error converting aperture column:", error);
      // Don't throw - this is non-critical for existing functionality
    }

    console.log("Database migrations completed successfully");
  } catch (error) {
    console.error("Error running migrations:", error);
    throw error;
  }
};
