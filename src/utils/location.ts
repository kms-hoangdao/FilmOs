import * as Location from "expo-location";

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
