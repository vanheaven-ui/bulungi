import { router } from "expo-router";
import { Box } from "native-base";
import ARMock from "../../components/ARMock";

export default function ScanScreen() {
  const handleResult = (type: string) => {
    router.push(`/guardian/view?type=${type}`);
  };

  return (
    <Box flex={1}>
      <ARMock onResult={handleResult} />
    </Box>
  );
}
