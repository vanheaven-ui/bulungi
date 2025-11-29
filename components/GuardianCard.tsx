import { HStack, Image, Pressable, Text, VStack } from "native-base";

export interface GuardianCardProps {
  name: string;
  type: string;
  image: any;
  description?: string;
  onPress?: () => void;
}

export default function GuardianCard({
  name,
  type,
  image,
  description = "",
  onPress,
}: GuardianCardProps) {
  return (
    <Pressable onPress={onPress}>
      <HStack
        bg="earth.50"
        borderRadius="lg"
        shadow={2}
        p={3}
        space={4}
        alignItems="center"
      >
        <Image
          source={image}
          alt={`${name} guardian`}
          size="md"
          borderRadius="xl"
        />

        <VStack flex={1} space={1}>
          <Text fontWeight="bold" fontSize="lg" color="primary.700">
            {name}
          </Text>

          <Text fontSize="sm" color="earth.600">
            {type}
          </Text>

          {description.length > 0 && (
            <Text fontSize="xs" color="earth.700" numberOfLines={2}>
              {description}
            </Text>
          )}
        </VStack>
      </HStack>
    </Pressable>
  );
}
