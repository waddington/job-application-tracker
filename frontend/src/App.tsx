import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/dates/styles.css";

import { MantineProvider } from "@mantine/core";
import { DatesProvider } from "@mantine/dates";
import { Notifications } from "@mantine/notifications";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import { router as defaultRouter } from "./router";
import { cssVariablesResolver, themeFor } from "./theme";
import { dayjsLocale, firstDayOfWeek } from "./utils/format";

export function App({ router = defaultRouter }: { router?: typeof defaultRouter }) {
  // Calendars' month and day names follow the chosen language (its dayjs locale), and the week's
  // first day its formats: Sunday in Latin American Spanish's, else Monday (docs/rfc/es.md).
  const { i18n } = useTranslation();
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          // "always": the server is on this machine, so losing the network says nothing about reaching it.
          // The default ("online") holds every request back from the browser's offline event on.
          queries: { staleTime: 10_000, refetchOnWindowFocus: true, networkMode: "always" },
          mutations: { networkMode: "always" },
        },
      }),
  );
  const theme = useMemo(() => themeFor(i18n.language), [i18n.language]);
  return (
    <MantineProvider theme={theme} cssVariablesResolver={cssVariablesResolver} defaultColorScheme="auto">
      <DatesProvider
        settings={{ locale: dayjsLocale(i18n.language), firstDayOfWeek: firstDayOfWeek(i18n.language) }}
      >
        <Notifications position="top-right" />
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>
      </DatesProvider>
    </MantineProvider>
  );
}
