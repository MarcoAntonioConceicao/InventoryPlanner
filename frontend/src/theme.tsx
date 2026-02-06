import type {} from "@mui/x-data-grid/themeAugmentation";
import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#6C5CE7" },
    secondary: { main: "#A29BFE" },
    background: {
      default: "#F6F7FB",
      paper: "#F6F7FB",
    },
    text: {
      primary: "#1F2330",
      secondary: "#6B7280",
    },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: [
      "Inter",
      "system-ui",
      "-apple-system",
      "Segoe UI",
      "Roboto",
      "Arial",
      "sans-serif",
    ].join(","),
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiAppBar: { styleOverrides: { root: { boxShadow: "none" } } },
    MuiCard: { styleOverrides: { root: { border: "1px solid #F6F7FB", boxShadow: "none" } } },
    MuiButton: { defaultProps: { disableElevation: true } },

    MuiDataGrid: {
      styleOverrides: {
        root: {
          borderColor: "#6c677a",
          "--DataGrid-rowBorderColor": "#6c677a",
        } as any, // se o TS reclamar da CSS var, deixa esse as any no root
      },
    },
  },
});
