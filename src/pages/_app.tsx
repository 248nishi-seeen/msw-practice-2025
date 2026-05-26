// src/pages/_app.tsx

import "@/styles/globals.css";

import type { AppProps } from "next/app";

import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
const theme = createTheme();

/**
 * QueryClient作成
 */
const queryClient = new QueryClient();

if (process.env.NEXT_PUBLIC_API_MOCKING === "enabled") {
  // import("../mocks/browser").then(({ worker }) => {
  //   worker.start();
  // });
}

export default function App({ Component, pageProps }: AppProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Component {...pageProps} />
      </ThemeProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
