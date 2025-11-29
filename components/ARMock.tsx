import { Box, Button, Text, VStack } from "native-base";

interface ARMockProps {
  onResult: (result: string) => void;
}

export default function ARMock({ onResult }: ARMockProps) {
  return (
    <Box flex={1} bg="black" alignItems="center" justifyContent="center">
      <VStack space={4}>
        <Text color="white">Camera Simulation</Text>

        <Button onPress={() => onResult("plastic")} colorScheme="primary">
          Detect Plastic
        </Button>
        <Button onPress={() => onResult("organic")} colorScheme="earth">
          Detect Organic
        </Button>
      </VStack>
    </Box>
  );
}
