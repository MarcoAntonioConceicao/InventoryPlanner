import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";

import type { Product } from "../store/productsSlice";
import type { RawMaterial } from "../store/rawMaterialsSlice";
import type { ProductMaterial } from "../store/productMaterialsSlice";

export function ProductEditDialog({
  open,
  product,
  rawMaterials,
  productMaterials,
  onClose,
  onSaveProduct,
  onAddMaterial,
  onUpdateMaterial,
  onDeleteMaterial,
}: {
  open: boolean;
  product: Product | null;

  rawMaterials: RawMaterial[];
  productMaterials: ProductMaterial[];

  onClose: () => void;

  onSaveProduct: (p: Product) => Promise<void>;
  onAddMaterial: (pm: Omit<ProductMaterial, "id">) => Promise<void>;
  onUpdateMaterial: (pm: ProductMaterial) => Promise<void>;
  onDeleteMaterial: (id: string) => Promise<void>;
}) {
  const [pForm, setPForm] = useState<Product | null>(product);

  const [newRawMaterialId, setNewRawMaterialId] = useState("");
  const [newQty, setNewQty] = useState("0");

  useEffect(() => setPForm(product), [product]);

  const productId = product?.id;
  const bomRows = useMemo(
    () => productMaterials.filter((x) => x.productId === productId),
    [productMaterials, productId]
  );

  const rawMaterialById = useMemo(() => {
    const m = new Map(rawMaterials.map((r) => [r.id, r]));
    return m;
  }, [rawMaterials]);

  const columns: GridColDef<ProductMaterial>[] = useMemo(
    () => [
      {
        field: "rawMaterialId",
        headerName: "Raw material",
        flex: 1.2,
        valueGetter: (v, row) => rawMaterialById.get(row.rawMaterialId)?.name ?? row.rawMaterialId,
      },
      {
        field: "quantityRequired",
        headerName: "Qty required",
        flex: 0.6,
        editable: true,
      },
      {
        field: "actions",
        headerName: "Actions",
        flex: 0.4,
        sortable: false,
        filterable: false,
        renderCell: (params) => (
          <IconButton
            size="small"
            onClick={() => {
              if (!confirm("Remove material from product?")) return;
              onDeleteMaterial(params.row.id);
            }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        ),
      },
    ],
    [onDeleteMaterial, rawMaterialById]
  );

  if (!pForm) return null;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Edit product</DialogTitle>

      <DialogContent sx={{ display: "grid", gap: 2 }}>
        <Box sx={{ display: "grid", gap: 2, mt: 1 }}>
          <Typography variant="subtitle1">Details</Typography>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <TextField
              label="Code"
              value={pForm.code}
              onChange={(e) => setPForm((p) => (p ? { ...p, code: e.target.value } : p))}
              fullWidth
            />
            <TextField
              label="Name"
              value={pForm.name}
              onChange={(e) => setPForm((p) => (p ? { ...p, name: e.target.value } : p))}
              fullWidth
            />
            <TextField
              label="Unit price"
              value={String(pForm.unitPrice)}
              onChange={(e) =>
                setPForm((p) => (p ? { ...p, unitPrice: Number(e.target.value) } : p))
              }
              fullWidth
            />
          </Stack>
        </Box>

        <Divider />

        <Box sx={{ display: "grid", gap: 2 }}>
          <Typography variant="subtitle1">Bill of materials</Typography>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <TextField
              select
              label="Raw material"
              value={newRawMaterialId}
              onChange={(e) => setNewRawMaterialId(e.target.value)}
              fullWidth
            >
              {rawMaterials.map((rm) => (
                <MenuItem key={rm.id} value={rm.id}>
                  {rm.code} — {rm.name}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="Quantity required"
              value={newQty}
              onChange={(e) => setNewQty(e.target.value)}
              fullWidth
            />

            <Button
              variant="contained"
              onClick={async () => {
                if (!productId) return;

                const qty = Number(newQty);
                if (!newRawMaterialId || Number.isNaN(qty) || qty <= 0) {
                  alert("Select raw material and set qty > 0");
                  return;
                }

                await onAddMaterial({
                  productId,
                  rawMaterialId: newRawMaterialId,
                  quantityRequired: qty,
                });

                setNewRawMaterialId("");
                setNewQty("0");
              }}
              sx={{ whiteSpace: "nowrap" }}
            >
              Add
            </Button>
          </Stack>

          <Box sx={{ height: 360 }}>
            <DataGrid
              rows={bomRows}
              columns={columns}
              getRowId={(r) => r.id}
              disableRowSelectionOnClick
              processRowUpdate={async (newRow) => {
                const qty = Number(newRow.quantityRequired);
                if (Number.isNaN(qty) || qty <= 0) throw new Error("Qty must be > 0");
                await onUpdateMaterial({ ...newRow, quantityRequired: qty });
                return newRow;
              }}
            />
          </Box>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Close</Button>
        <Button
          variant="contained"
          onClick={async () => {
            await onSaveProduct({
              ...pForm,
              code: pForm.code.trim(),
              name: pForm.name.trim(),
            });
            onClose();
          }}
        >
          Save product
        </Button>
      </DialogActions>
    </Dialog>
  );
}
