import { db } from "@/src/core/database/database";
import uuid from "react-native-uuid";
import type {
  CreateRollInput,
  Photo,
  Roll,
  UpdateRollInput
} from "./roll.types";

/**
 * Roll Repository
 * Handles all database operations for film rolls
 * Abstracts SQLite implementation from UI layer
 */

/**
 * Creates a new roll in the database
 */
export const createRoll = (input: CreateRollInput): Roll => {
  const now = new Date().toISOString();
  const roll: Roll = {
    id: String(uuid.v4()),
    filmBrand: input.filmBrand,
    filmModel: input.filmModel,
    iso: input.iso,
    totalExposures: input.totalExposures,
    aperture: input.aperture || null,
    shutterSpeed: input.shutterSpeed || null,
    location: input.location || null,
    dateLoaded: input.dateLoaded || null,
    note: input.note || null,
    createdAt: now,
    updatedAt: now
  };

  db.runSync(
    `INSERT INTO rolls (id, film_brand, film_model, iso, total_exposures, aperture, shutter_speed, location, date_loaded, note, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      roll.id,
      roll.filmBrand,
      roll.filmModel,
      roll.iso,
      roll.totalExposures,
      roll.aperture,
      roll.shutterSpeed,
      roll.location,
      roll.dateLoaded,
      roll.note,
      roll.createdAt,
      roll.updatedAt
    ]
  );

  return roll;
};

/**
 * Gets all rolls from the database
 */
export const getAllRolls = (): Roll[] => {
  const rows = db.getAllSync(
    `SELECT * FROM rolls ORDER BY created_at DESC`
  ) as any[];

  return rows.map(mapRowToRoll);
};

/**
 * Gets a single roll by ID
 */
export const getRollById = (id: string): Roll | null => {
  const row = db.getFirstSync(`SELECT * FROM rolls WHERE id = ?`, [id]) as any;

  if (!row) {
    return null;
  }

  return mapRowToRoll(row);
};

/**
 * Deletes a roll from the database
 */
export const deleteRoll = (id: string): void => {
  db.runSync(`DELETE FROM rolls WHERE id = ?`, [id]);
};

/**
 * Updates a roll in the database
 */
export const updateRoll = (id: string, input: UpdateRollInput): Roll | null => {
  const existingRoll = getRollById(id);

  if (!existingRoll) {
    return null;
  }

  const updatedAt = new Date().toISOString();
  const updatedRoll: Roll = {
    ...existingRoll,
    ...input,
    updatedAt
  };

  db.runSync(
    `UPDATE rolls 
     SET film_brand = ?, film_model = ?, iso = ?, total_exposures = ?, aperture = ?, shutter_speed = ?, location = ?, date_loaded = ?, note = ?, updated_at = ?
     WHERE id = ?`,
    [
      updatedRoll.filmBrand,
      updatedRoll.filmModel,
      updatedRoll.iso,
      updatedRoll.totalExposures,
      updatedRoll.aperture,
      updatedRoll.shutterSpeed,
      updatedRoll.location,
      updatedRoll.dateLoaded,
      updatedRoll.note,
      updatedRoll.updatedAt,
      id
    ]
  );

  return updatedRoll;
};

/**
 * Maps database row to Roll type
 * Converts snake_case to camelCase
 */
const mapRowToRoll = (row: any): Roll => ({
  id: row.id,
  filmBrand: row.film_brand,
  filmModel: row.film_model,
  iso: row.iso,
  totalExposures: row.total_exposures,
  aperture: row.aperture,
  shutterSpeed: row.shutter_speed,
  location: row.location,
  dateLoaded: row.date_loaded,
  note: row.note,
  createdAt: row.created_at,
  updatedAt: row.updated_at
});

/**
 * Adds a photo to a roll
 */
export const addPhotoToRoll = (
  rollId: string,
  imageUri: string,
  assetId?: string | null
): Photo => {
  const now = new Date().toISOString();
  const photo: Photo = {
    id: String(uuid.v4()),
    rollId,
    imageUri,
    assetId: assetId || null,
    createdAt: now
  };

  db.runSync(
    `INSERT INTO photos (id, roll_id, image_uri, asset_id, created_at) VALUES (?, ?, ?, ?, ?)`,
    [photo.id, photo.rollId, photo.imageUri, photo.assetId, photo.createdAt]
  );

  return photo;
};

/**
 * Gets all photos for a specific roll
 */
export const getPhotosByRoll = (rollId: string): Photo[] => {
  const rows = db.getAllSync(
    `SELECT * FROM photos WHERE roll_id = ? ORDER BY created_at DESC`,
    [rollId]
  ) as any[];

  return rows.map((row) => ({
    id: row.id,
    rollId: row.roll_id,
    imageUri: row.image_uri,
    assetId: row.asset_id,
    createdAt: row.created_at
  }));
};

/**
 * Deletes a photo
 */
export const deletePhoto = (id: string): void => {
  db.runSync(`DELETE FROM photos WHERE id = ?`, [id]);
};

/**
 * Gets photo count for a roll
 */
export const getPhotoCountByRoll = (rollId: string): number => {
  const result = db.getFirstSync(
    `SELECT COUNT(*) as count FROM photos WHERE roll_id = ?`,
    [rollId]
  ) as any;

  return result?.count || 0;
};

/**
 * Checks if a photo with the same assetId or URI already exists in a roll
 * Prioritizes assetId check if provided, as it's more reliable across sessions
 */
export const isPhotoDuplicate = (
  rollId: string,
  imageUri: string,
  assetId?: string | null
): boolean => {
  // If assetId is provided, check by assetId first (more reliable)
  if (assetId) {
    const result = db.getFirstSync(
      `SELECT COUNT(*) as count FROM photos WHERE roll_id = ? AND asset_id = ?`,
      [rollId, assetId]
    ) as any;
    return (result?.count || 0) > 0;
  }

  // Fallback to URI check for backwards compatibility
  const result = db.getFirstSync(
    `SELECT COUNT(*) as count FROM photos WHERE roll_id = ? AND image_uri = ?`,
    [rollId, imageUri]
  ) as any;
  return (result?.count || 0) > 0;
};

/**
 * Gets preview photos for a roll (limited to first N photos)
 */
export const getPhotoPreviewsByRoll = (
  rollId: string,
  limit: number = 4
): Photo[] => {
  const rows = db.getAllSync(
    `SELECT * FROM photos WHERE roll_id = ? ORDER BY created_at ASC LIMIT ?`,
    [rollId, limit]
  ) as any[];

  return rows.map((row) => ({
    id: row.id,
    rollId: row.roll_id,
    imageUri: row.image_uri,
    assetId: row.asset_id,
    createdAt: row.created_at
  }));
};
