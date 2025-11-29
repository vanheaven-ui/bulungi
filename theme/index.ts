import { extendTheme } from "native-base";

export const BULUNGI_THEME = extendTheme({
  colors: {
    primary: {
      50: "#e8f7e9",
      100: "#c6eac7",
      200: "#a3dda4",
      300: "#7ed082",
      400: "#5bc460",
      500: "#42aa47", // Matooke green
      600: "#338437",
      700: "#235e27",
      800: "#123818",
      900: "#001307",
    },
    earth: {
      50: "#f7f4ec",
      100: "#e6dcc4",
      200: "#d4c49c",
      300: "#c2ab74",
      400: "#b0924c",
      500: "#977933", // earth tone
      600: "#766027",
      700: "#55471b",
      800: "#332e0f",
      900: "#121403",
    },
  },
  components: {
    Text: {
      baseStyle: { color: "#333" },
    },
  },
});
