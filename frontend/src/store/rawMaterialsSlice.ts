import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../lib/api";

export type RawMaterial = {
  id: string;
  code: string;
  name: string;
  stockQuantity: number;
};

type State = {
  items: RawMaterial[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error?: string;
};

const initialState: State = { items: [], status: "idle" };

export const fetchRawMaterials = createAsyncThunk("rawMaterials/fetch", async () => {
  const res = await api.get<RawMaterial[]>("/api/raw-materials");
  return res.data;
});

export const createRawMaterial = createAsyncThunk(
  "rawMaterials/create",
  async (payload: Omit<RawMaterial, "id">) => {
    const res = await api.post<RawMaterial>("/api/raw-materials", payload);
    return res.data;
  }
);

export const updateRawMaterial = createAsyncThunk(
  "rawMaterials/update",
  async (payload: RawMaterial) => {
    const res = await api.put<RawMaterial>(`/api/raw-materials/${payload.id}`, payload);
    return res.data;
  }
);

export const deleteRawMaterial = createAsyncThunk(
  "rawMaterials/delete",
  async (id: string) => {
    await api.delete(`/api/raw-materials/${id}`);
    return id;
  }
);

const slice = createSlice({
  name: "rawMaterials",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRawMaterials.pending, (state) => {
        state.status = "loading";
        state.error = undefined;
      })
      .addCase(fetchRawMaterials.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchRawMaterials.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(createRawMaterial.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateRawMaterial.fulfilled, (state, action) => {
        const idx = state.items.findIndex((x) => x.id === action.payload.id);
        if (idx >= 0) state.items[idx] = action.payload;
      })
      .addCase(deleteRawMaterial.fulfilled, (state, action) => {
        state.items = state.items.filter((x) => x.id !== action.payload);
      });
  },
});

export default slice.reducer;
