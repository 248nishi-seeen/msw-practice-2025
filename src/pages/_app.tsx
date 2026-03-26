// src/pages/_app.tsx
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import type { AppProps } from "next/app";
import "@/styles/globals.css";

const theme = createTheme();

if (process.env.NEXT_PUBLIC_API_MOCKING === "enabled") {
  // import("../mocks/browser").then(({ worker }) => {
  //   worker.start();
  // });
}

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Component {...pageProps} />
    </ThemeProvider>
  );
}
