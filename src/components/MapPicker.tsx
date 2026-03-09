import * as Location from "expo-location";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import MapView, { Marker, Region } from "react-native-maps";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../core/theme";
import { Button } from "./Button";

interface MapPickerProps {
  value?: string;
  onLocationSelect: (location: {
    address: string;
    latitude: number;
    longitude: number;
  }) => void;
  label?: string;
  placeholder?: string;
}

export const MapPicker: React.FC<MapPickerProps> = ({
  value,
  onLocationSelect,
  label,
  placeholder = "Select location on map"
}) => {
  const { theme } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);
  const [region, setRegion] = useState<Region>({
    latitude: 37.78825,
    longitude: -122.4324,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421
  });
  const [selectedLocation, setSelectedLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (modalVisible) {
      getCurrentLocation();
    }
  }, [modalVisible]);

  const getCurrentLocation = async () => {
    try {
      setLoading(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setLoading(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High
      });

      const newRegion = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421
      };

      setRegion(newRegion);
      setSelectedLocation({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude
      });
      setLoading(false);
    } catch (error) {
      console.warn("Error getting current location:", error);
      setLoading(false);
    }
  };

  const handleMapPress = (event: any) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;
    setSelectedLocation({ latitude, longitude });
  };

  const handleRegionChangeComplete = (newRegion: Region) => {
    setRegion(newRegion);
  };

  const handleZoomIn = () => {
    setRegion({
      ...region,
      latitudeDelta: region.latitudeDelta / 2,
      longitudeDelta: region.longitudeDelta / 2
    });
  };

  const handleZoomOut = () => {
    setRegion({
      ...region,
      latitudeDelta: region.latitudeDelta * 2,
      longitudeDelta: region.longitudeDelta * 2
    });
  };

  const handleConfirm = async () => {
    if (!selectedLocation) return;

    try {
      setLoading(true);
      const addresses = await Location.reverseGeocodeAsync({
        latitude: selectedLocation.latitude,
        longitude: selectedLocation.longitude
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
        address = `${selectedLocation.latitude.toFixed(6)}, ${selectedLocation.longitude.toFixed(6)}`;
      }

      onLocationSelect({
        address,
        latitude: selectedLocation.latitude,
        longitude: selectedLocation.longitude
      });

      setModalVisible(false);
      setLoading(false);
    } catch (error) {
      console.warn("Error reverse geocoding:", error);
      // Fallback to coordinates
      onLocationSelect({
        address: `${selectedLocation.latitude.toFixed(6)}, ${selectedLocation.longitude.toFixed(6)}`,
        latitude: selectedLocation.latitude,
        longitude: selectedLocation.longitude
      });
      setModalVisible(false);
      setLoading(false);
    }
  };

  const styles = StyleSheet.create({
    container: {
      marginBottom: 16
    },
    label: {
      fontSize: 14,
      fontWeight: "600",
      marginBottom: 8,
      color: theme.colors.text
    },
    inputButton: {
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: 8,
      padding: 12,
      backgroundColor: theme.colors.card
    },
    inputText: {
      fontSize: 16,
      color: theme.colors.text
    },
    placeholderText: {
      fontSize: 16,
      color: theme.colors.textSecondary
    },
    modalContainer: {
      flex: 1,
      backgroundColor: theme.colors.background
    },
    modalHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
      backgroundColor: theme.colors.card
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.colors.text
    },
    closeButton: {
      padding: 8
    },
    closeButtonText: {
      fontSize: 16,
      color: theme.colors.primary
    },
    mapContainer: {
      flex: 1,
      position: "relative"
    },
    map: {
      flex: 1
    },
    zoomControls: {
      position: "absolute",
      right: 16,
      top: "50%",
      transform: [{ translateY: -50 }],
      backgroundColor: theme.colors.card,
      borderRadius: 8,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5
    },
    zoomButton: {
      width: 44,
      height: 44,
      justifyContent: "center",
      alignItems: "center",
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border
    },
    zoomButtonLast: {
      borderBottomWidth: 0
    },
    zoomButtonText: {
      fontSize: 24,
      fontWeight: "bold",
      color: theme.colors.text
    },
    footer: {
      padding: 16,
      backgroundColor: theme.colors.card,
      borderTopWidth: 1,
      borderTopColor: theme.colors.border
    },
    locationText: {
      fontSize: 14,
      color: theme.colors.textSecondary,
      marginBottom: 12,
      textAlign: "center"
    },
    loadingContainer: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "rgba(0,0,0,0.3)"
    }
  });

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TouchableOpacity
        style={styles.inputButton}
        onPress={() => setModalVisible(true)}
      >
        <Text style={value ? styles.inputText : styles.placeholderText}>
          {value || placeholder}
        </Text>
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <SafeAreaView style={styles.modalContainer} edges={["top", "bottom"]}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Location</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>Cancel</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.mapContainer}>
            <MapView
              style={styles.map}
              region={region}
              onPress={handleMapPress}
              onRegionChangeComplete={handleRegionChangeComplete}
              showsUserLocation
              showsMyLocationButton
              zoomEnabled={true}
              zoomControlEnabled={true}
              scrollEnabled={true}
              pitchEnabled={true}
              rotateEnabled={true}
            >
              {selectedLocation && <Marker coordinate={selectedLocation} />}
            </MapView>

            <View style={styles.zoomControls}>
              <TouchableOpacity
                style={styles.zoomButton}
                onPress={handleZoomIn}
                activeOpacity={0.7}
              >
                <Text style={styles.zoomButtonText}>+</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.zoomButton, styles.zoomButtonLast]}
                onPress={handleZoomOut}
                activeOpacity={0.7}
              >
                <Text style={styles.zoomButtonText}>−</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.footer}>
            {selectedLocation && (
              <Text style={styles.locationText}>
                {selectedLocation.latitude.toFixed(6)},{" "}
                {selectedLocation.longitude.toFixed(6)}
              </Text>
            )}
            <Button
              title="Confirm Location"
              onPress={handleConfirm}
              disabled={!selectedLocation || loading}
            />
          </View>

          {loading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
          )}
        </SafeAreaView>
      </Modal>
    </View>
  );
};
