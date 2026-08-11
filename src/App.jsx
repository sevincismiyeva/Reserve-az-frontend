import "./i18n";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ROUTES } from "./routes/routes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";


import LangProvider from "./Context/LangContext";

function App() {
  const router = createBrowserRouter(ROUTES);
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <LangProvider>
        <RouterProvider router={router} />
      </LangProvider>
    </QueryClientProvider>
  );
}

export default App;
