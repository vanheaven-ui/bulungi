import { Stack } from "expo-router";
import { NativeBaseProvider } from "native-base";
import { BULUNGI_THEME } from "../theme";

export default function RootLayout() {
  return (
    <NativeBaseProvider theme={BULUNGI_THEME}>
      <Stack screenOptions={{ headerShown: false }} />
    </NativeBaseProvider>
  );
}
