/**
 * Roll type definitions
 * Represents a film roll with all metadata
 */

export interface Photo {
  id: string;
  rollId: string;
  imageUri: string;
  assetId: string | null;
  createdAt: string;
}

export interface Roll {
  id: string;
  filmBrand: string;
  filmModel: string;
  iso: number;
  totalExposures: number;
  aperture: string | null;
  shutterSpeed: string | null;
  location: string | null;
  dateLoaded: string | null;
  note: string | null;
  photos?: Photo[];
  createdAt: string;
  updatedAt: string;
}

/**
 * Input type for creating a new roll
 */
export interface CreateRollInput {
  filmBrand: string;
  filmModel: string;
  iso: number;
  totalExposures: number;
  aperture?: string;
  shutterSpeed?: string;
  location?: string;
  dateLoaded?: string;
  note?: string;
}

/**
 * Input type for updating a roll
 */
export interface UpdateRollInput {
  filmBrand?: string;
  filmModel?: string;
  iso?: number;
  totalExposures?: number;
  aperture?: string;
  shutterSpeed?: string;
  location?: string;
  dateLoaded?: string;
  note?: string;
}
