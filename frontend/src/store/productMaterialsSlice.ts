import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../lib/api";

export type ProductMaterial = {
  id: string;
  productId: string;
  rawMaterialId: string;
  quantityRequired: number;
};

type State = {
  items: ProductMaterial[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error?: string;
};

const initialState: State = { items: [], status: "idle" };

export const fetchProductMaterials = createAsyncThunk("productMaterials/fetch", async () => {
  const res = await api.get<ProductMaterial[]>("/api/product-materials");
  return res.data;
});

export const createProductMaterial = createAsyncThunk(
  "productMaterials/create",
  async (payload: Omit<ProductMaterial, "id">) => {
    const res = await api.post<ProductMaterial>("/api/product-materials", payload);
    return res.data;
  }
);

export const updateProductMaterial = createAsyncThunk(
  "productMaterials/update",
  async (payload: ProductMaterial) => {
    const res = await api.put<ProductMaterial>(`/api/product-materials/${payload.id}`, payload);
    return res.data;
  }
);

export const deleteProductMaterial = createAsyncThunk(
  "productMaterials/delete",
  async (id: string) => {
    await api.delete(`/api/product-materials/${id}`);
    return id;
  }
);

const slice = createSlice({
  name: "productMaterials",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductMaterials.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(fetchProductMaterials.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProductMaterials.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(createProductMaterial.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateProductMaterial.fulfilled, (state, action) => {
        const idx = state.items.findIndex((x) => x.id === action.payload.id);
        if (idx >= 0) state.items[idx] = action.payload;
      })
      .addCase(deleteProductMaterial.fulfilled, (state, action) => {
        state.items = state.items.filter((x) => x.id !== action.payload);
      });
  },
});

export default slice.reducer;
