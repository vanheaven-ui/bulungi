import { router, useLocalSearchParams } from "expo-router";
import { Box, Button, Image, Text, VStack } from "native-base";

export default function GuardianView() {
  const { type } = useLocalSearchParams();

  const guardianImage =
    type === "plastic"
      ? require("../../assets/guardians/nile-weaver.png")
      : require("../../assets/guardians/matooke-sentinel.png");

  return (
    <Box flex={1} safeArea p={4} bg="earth.50">
      <VStack space={4} alignItems="center">
        <Image source={guardianImage} alt="Guardian" size="2xl" />
        <Text fontSize="xl" fontWeight="bold">
          Guardian Awakened: {type}
        </Text>
        <Button onPress={() => router.back()}>Close</Button>
      </VStack>
    </Box>
  );
}
