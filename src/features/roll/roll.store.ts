import { create } from "zustand";
import * as rollRepository from "./roll.repository";
import type {
  CreateRollInput,
  Photo,
  Roll,
  UpdateRollInput
} from "./roll.types";

/**
 * Roll Store
 * Manages roll state using Zustand
 * Provides actions to interact with roll repository
 */

interface RollStore {
  // State
  rolls: Roll[];
  selectedRoll: Roll | null;
  photos: Photo[];
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchRolls: () => void;
  fetchRollById: (id: string) => void;
  addRoll: (input: CreateRollInput) => Roll;
  removeRoll: (id: string) => void;
  updateRollData: (id: string, input: UpdateRollInput) => void;
  setSelectedRoll: (roll: Roll | null) => void;
  fetchPhotosByRoll: (rollId: string) => void;
  addPhoto: (
    rollId: string,
    imageUri: string,
    assetId?: string | null
  ) => Photo;
  removePhoto: (id: string) => void;
  clearPhotos: () => void;
  clearError: () => void;
}

export const useRollStore = create<RollStore>((set, get) => ({
  // Initial state
  rolls: [],
  selectedRoll: null,
  photos: [],
  isLoading: false,
  error: null,

  // Fetch all rolls
  fetchRolls: () => {
    try {
      set({ isLoading: true, error: null });
      const rolls = rollRepository.getAllRolls();
      set({ rolls, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to fetch rolls",
        isLoading: false
      });
    }
  },

  // Fetch single roll by ID
  fetchRollById: (id: string) => {
    try {
      set({ isLoading: true, error: null });
      const roll = rollRepository.getRollById(id);
      set({ selectedRoll: roll, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to fetch roll",
        isLoading: false
      });
    }
  },

  // Add new roll
  addRoll: (input: CreateRollInput) => {
    try {
      set({ error: null });
      const newRoll = rollRepository.createRoll(input);
      set((state) => ({
        rolls: [newRoll, ...state.rolls]
      }));
      return newRoll;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to create roll";
      set({ error: errorMessage });
      throw new Error(errorMessage);
    }
  },

  // Remove roll
  removeRoll: (id: string) => {
    try {
      set({ error: null });
      rollRepository.deleteRoll(id);
      set((state) => ({
        rolls: state.rolls.filter((roll) => roll.id !== id),
        selectedRoll: state.selectedRoll?.id === id ? null : state.selectedRoll
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to delete roll"
      });
    }
  },

  // Update roll
  updateRollData: (id: string, input: UpdateRollInput) => {
    try {
      set({ error: null });
      const updatedRoll = rollRepository.updateRoll(id, input);

      if (updatedRoll) {
        set((state) => ({
          rolls: state.rolls.map((roll) =>
            roll.id === id ? updatedRoll : roll
          ),
          selectedRoll:
            state.selectedRoll?.id === id ? updatedRoll : state.selectedRoll
        }));
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to update roll"
      });
    }
  },

  // Set selected roll
  setSelectedRoll: (roll: Roll | null) => {
    set({ selectedRoll: roll });
  },

  // Fetch photos for a roll
  fetchPhotosByRoll: (rollId: string) => {
    try {
      set({ error: null });
      const photos = rollRepository.getPhotosByRoll(rollId);
      set({ photos });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to fetch photos"
      });
    }
  },

  // Add photo to roll
  addPhoto: (rollId: string, imageUri: string, assetId?: string | null) => {
    try {
      set({ error: null });
      const newPhoto = rollRepository.addPhotoToRoll(rollId, imageUri, assetId);
      set((state) => ({
        photos: [newPhoto, ...state.photos]
      }));
      return newPhoto;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to add photo";
      set({ error: errorMessage });
      throw new Error(errorMessage);
    }
  },

  // Remove photo
  removePhoto: (id: string) => {
    try {
      set({ error: null });
      rollRepository.deletePhoto(id);
      set((state) => ({
        photos: state.photos.filter((photo) => photo.id !== id)
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Failed to delete photo"
      });
    }
  },

  // Clear photos
  clearPhotos: () => {
    set({ photos: [] });
  },

  // Clear error
  clearError: () => {
    set({ error: null });
  }
}));
