import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../lib/api";

export type Product = {
  id: string;
  code: string;
  name: string;
  unitPrice: number;
};

type State = {
  items: Product[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error?: string;
};

const initialState: State = { items: [], status: "idle" };

export const fetchProducts = createAsyncThunk("products/fetch", async () => {
  const res = await api.get<Product[]>("/api/products");
  return res.data;
});

export const createProduct = createAsyncThunk(
  "products/create",
  async (payload: Omit<Product, "id">) => {
    const res = await api.post<Product>("/api/products", payload);
    return res.data;
  }
);

export const updateProduct = createAsyncThunk("products/update", async (payload: Product) => {
  const res = await api.put<Product>(`/api/products/${payload.id}`, payload);
  return res.data;
});

export const deleteProduct = createAsyncThunk("products/delete", async (id: string) => {
  await api.delete(`/api/products/${id}`);
  return id;
});

const slice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const idx = state.items.findIndex((x) => x.id === action.payload.id);
        if (idx >= 0) state.items[idx] = action.payload;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter((x) => x.id !== action.payload);
      });
  },
});

export default slice.reducer;
