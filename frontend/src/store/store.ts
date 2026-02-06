import { configureStore } from "@reduxjs/toolkit";
import productionPlanReducer from "./productionPlanSlice";
import rawMaterialsReducer from "./rawMaterialsSlice";
import productsReducer from "./productsSlice";
import productMaterialsReducer from "./productMaterialsSlice";

export const store = configureStore({
  reducer: {
    productionPlan: productionPlanReducer,
     rawMaterials: rawMaterialsReducer,
     products: productsReducer,
     productMaterials: productMaterialsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
