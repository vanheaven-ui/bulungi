import * as Location from "expo-location";
import { Link } from "expo-router";
import { Box, Button, Text, VStack } from "native-base";
import { useCallback, useState } from "react";
import MapView, { Marker } from "react-native-maps";

export default function MapScreen() {
  const [location, setLocation] =
    useState<Location.LocationObjectCoords | null>(null);

  const getLocation = useCallback(async () => {
    const { granted } = await Location.requestForegroundPermissionsAsync();
    if (!granted) return;

    const pos = await Location.getCurrentPositionAsync({});
    setLocation(pos.coords);
  }, []);

  return (
    <Box flex={1}>
      {location ? (
        <MapView
          style={{ flex: 1 }}
          initialRegion={{
            latitude: location.latitude,
            longitude: location.longitude,
            latitudeDelta: 0.005,
            longitudeDelta: 0.005,
          }}
        >
          <Marker
            coordinate={{
              latitude: location.latitude,
              longitude: location.longitude,
            }}
            title="You"
            description="Current location"
          />
        </MapView>
      ) : (
        <VStack flex={1} alignItems="center" justifyContent="center" space={4}>
          <Text>Bulungi Map</Text>
          <Button onPress={getLocation}>Enable Location</Button>
        </VStack>
      )}

      <Link href="/scan" asChild>
        <Button position="absolute" bottom={10} right={4}>
          Scan Trash
        </Button>
      </Link>
    </Box>
  );
}
