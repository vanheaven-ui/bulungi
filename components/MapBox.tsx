import * as Location from "expo-location";
import { Box } from "native-base";
import { useEffect, useState } from "react";
import MapView, { Marker, Region } from "react-native-maps";

export interface MapBoxMarker {
  id: string;
  title?: string;
  description?: string;
  latitude: number;
  longitude: number;
}

export interface MapBoxProps {
  markers?: MapBoxMarker[];
  initialRegion?: Region;
  showUser?: boolean;
}

export default function MapBox({
  markers = [],
  initialRegion,
  showUser = true,
}: MapBoxProps) {
  const [userRegion, setUserRegion] = useState<Region | null>(
    initialRegion ?? null
  );

  useEffect(() => {
    const run = async () => {
      if (!showUser) return;

      const { granted } = await Location.requestForegroundPermissionsAsync();
      if (!granted) return;

      const pos = await Location.getCurrentPositionAsync({});
      const region = {
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
        latitudeDelta: 0.004,
        longitudeDelta: 0.004,
      };

      setUserRegion(region);
    };

    run();
  }, []);

  return (
    <Box flex={1}>
      {userRegion && (
        <MapView
          style={{ flex: 1 }}
          initialRegion={userRegion}
          showsUserLocation={showUser}
        >
          {markers.map((m) => (
            <Marker
              key={m.id}
              coordinate={{ latitude: m.latitude, longitude: m.longitude }}
              title={m.title}
              description={m.description}
            />
          ))}
        </MapView>
      )}
    </Box>
  );
}
