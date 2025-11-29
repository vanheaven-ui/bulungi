import * as Linking from "expo-linking";
import { Box, Button, Text, VStack } from "native-base";

export default function Quests() {
  const share = () => {
    const msg = encodeURIComponent("Join me for a Bulungi cleanup quest!");
    Linking.openURL(`whatsapp://send?text=${msg}`);
  };

  return (
    <Box p={4} flex={1}>
      <VStack space={4}>
        <Text fontSize="xl" fontWeight="bold">
          Group Quests
        </Text>
        <Button onPress={share}>Invite Crew via WhatsApp</Button>
      </VStack>
    </Box>
  );
}
