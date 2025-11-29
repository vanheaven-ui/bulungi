import { Box, Button, Text, VStack } from "native-base";
import { useBulungiStore } from "../../store/useBulungiStore";

export default function Profile() {
  const { scans, loadScans } = useBulungiStore();

  return (
    <Box p={4} flex={1}>
      <VStack space={4}>
        <Text fontSize="xl">Bulungi Steward</Text>
        <Button onPress={loadScans}>Load Activity</Button>
        <Text>Scans: {scans.length}</Text>
      </VStack>
    </Box>
  );
}
