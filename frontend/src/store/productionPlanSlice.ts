import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../lib/api";

export type ProductionPlan = {
  generatedAt: string;
  currency: string;
  items: Array<{
    productId: string;
    productCode: string;
    productName: string;
    unitPrice: number;
    suggestedQuantity: number;
    totalValue: number;
    materials: Array<{
      rawMaterialId: string;
      rawMaterialCode: string;
      rawMaterialName: string;
      requiredPerUnit: number;
      stockBefore: number;
      stockAfter: number;
    }>;
  }>;
  grandTotalValue: number;
  remainingStock: Record<string, number>;
};

type State = {
  data: ProductionPlan | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error?: string;
};

const initialState: State = { data: null, status: "idle" };

export const fetchProductionPlan = createAsyncThunk(
  "productionPlan/fetch",
  async () => {
    const res = await api.get<ProductionPlan>("/api/production-plan");
    return res.data;
  }
);

const slice = createSlice({
  name: "productionPlan",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductionPlan.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(fetchProductionPlan.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(fetchProductionPlan.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default slice.reducer;
