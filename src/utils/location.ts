import * as Location from "expo-location";

export interface LocationData {
  address: string;
  latitude: number;
  longitude: number;
}

/**
 * Get current location and format as address string
 * @returns Promise with formatted address string or null if failed
 */
export async function getCurrentLocationAddress(): Promise<string | null> {
  try {
    // Request location permissions
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      console.warn("Location permission denied");
      return null;
    }

    // Get current position
    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High
    });

    const { latitude, longitude } = location.coords;

    // Reverse geocode to get address
    const addresses = await Location.reverseGeocodeAsync({
      latitude,
      longitude
    });

    if (addresses && addresses.length > 0) {
      const address = addresses[0];
      // Format address: street, city, region, country
      const addressParts = [
        address.street,
        address.city,
        address.region,
        address.country
      ].filter(Boolean);

      return addressParts.join(", ");
    }

    return null;
  } catch (error) {
    console.warn("Error getting location:", error);
    return null;
  }
}

/**
 * Get current location with coordinates
 * @returns Promise with LocationData or null if failed
 */
export async function getCurrentLocation(): Promise<LocationData | null> {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      console.warn("Location permission denied");
      return null;
    }

    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High
    });

    const { latitude, longitude } = location.coords;

    const addresses = await Location.reverseGeocodeAsync({
      latitude,
      longitude
    });

    let address = "";
    if (addresses && addresses.length > 0) {
      const addr = addresses[0];
      const addressParts = [
        addr.street,
        addr.city,
        addr.region,
        addr.country
      ].filter(Boolean);
      address = addressParts.join(", ");
    } else {
      address = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
    }

    return { address, latitude, longitude };
  } catch (error) {
    console.warn("Error getting location:", error);
    return null;
  }
}

/**
 * Convert coordinates to address string
 * @param latitude Latitude coordinate
 * @param longitude Longitude coordinate
 * @returns Promise with formatted address string
 */
export async function getAddressFromCoordinates(
  latitude: number,
  longitude: number
): Promise<string> {
  try {
    const addresses = await Location.reverseGeocodeAsync({
      latitude,
      longitude
    });

    if (addresses && addresses.length > 0) {
      const address = addresses[0];
      const addressParts = [
        address.street,
        address.city,
        address.region,
        address.country
      ].filter(Boolean);

      return addressParts.join(", ");
    }

    return `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
  } catch (error) {
    console.warn("Error reverse geocoding:", error);
    return `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
  }
}
