import { Box, Button, Text, VStack } from "native-base";
import { useBulungiStore } from "../../store/useBulungiStore";

export default function Rewards() {
  const rewards = useBulungiStore((s) => s.rewards);

  return (
    <Box p={4} flex={1}>
      <VStack space={4}>
        <Text fontSize="xl">Your Points: {rewards}</Text>
        <Button isDisabled>Claim 5,000 UGX Task (coming soon)</Button>
      </VStack>
    </Box>
  );
}
