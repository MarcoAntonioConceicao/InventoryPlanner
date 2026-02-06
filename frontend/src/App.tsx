import { useState } from "react";
import { AppLayout } from "./layout/AppLayout";
import { ProductionPlanPage } from "./pages/ProductionPlanPage";
import { RawMaterialsPage } from "./pages/RawMaterialsPage";
import { ProductsPage } from "./pages/ProductsPage";

type Route = "plan" | "products" | "raw-materials";

export default function App() {
  const [route, setRoute] = useState<Route>("plan");

return (
  <AppLayout
    title={
      route === "plan"
        ? "Production plan"
        : route === "products"
        ? "Products"
        : "Raw materials"
    }
    currentRoute={route}
    onNavigate={setRoute}
  >
    {route === "plan" && <ProductionPlanPage />}
    {route === "raw-materials" && <RawMaterialsPage />}
    {route === "products" && <ProductsPage />}
  </AppLayout>
);

}
