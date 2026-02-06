import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";

import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  createRawMaterial,
  deleteRawMaterial,
  fetchRawMaterials,
  type RawMaterial,
  updateRawMaterial,
} from "../store/rawMaterialsSlice";

type FormState = {
  id?: string;
  code: string;
  name: string;
  stockQuantity: string; // string pra input
};

export function RawMaterialsPage() {
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector((s) => s.rawMaterials);

  const [open, setOpen] = useState(false);
  const [snack, setSnack] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>({ code: "", name: "", stockQuantity: "0" });

  useEffect(() => {
    dispatch(fetchRawMaterials());
  }, [dispatch]);

  const rows = items;

  const columns: GridColDef<RawMaterial>[] = useMemo(
    () => [
      { field: "code", headerName: "Code", flex: 0.6, minWidth: 120 },
      { field: "name", headerName: "Name", flex: 1.4, minWidth: 220 },
      { field: "stockQuantity", headerName: "Stock qty", flex: 0.6, minWidth: 140 },
      {
        field: "actions",
        headerName: "Actions",
        flex: 0.6,
        minWidth: 140,
        sortable: false,
        filterable: false,
        renderCell: (params) => (
          <Stack direction="row" spacing={1}>
            <IconButton
              size="small"
              onClick={() => {
                const rm = params.row;
                setForm({
                  id: rm.id,
                  code: rm.code,
                  name: rm.name,
                  stockQuantity: String(rm.stockQuantity),
                });
                setOpen(true);
              }}
            >
              <EditIcon fontSize="small" />
            </IconButton>

            <IconButton
              size="small"
              onClick={async () => {
                if (!confirm(`Delete raw material "${params.row.code}"?`)) return;
                await dispatch(deleteRawMaterial(params.row.id));
                setSnack("Deleted");
              }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Stack>
        ),
      },
    ],
    [dispatch]
  );

  const isEdit = Boolean(form.id);

  async function onSave() {
    if (!form.code.trim() || !form.name.trim()) {
      setSnack("Code and Name are required");
      return;
    }

    const qty = Number(form.stockQuantity);
    if (Number.isNaN(qty) || qty < 0) {
      setSnack("Stock quantity must be a number >= 0");
      return;
    }

    if (isEdit) {
      await dispatch(
        updateRawMaterial({
          id: form.id!,
          code: form.code.trim(),
          name: form.name.trim(),
          stockQuantity: qty,
        })
      );
      setSnack("Updated");
    } else {
      await dispatch(
        createRawMaterial({
          code: form.code.trim(),
          name: form.name.trim(),
          stockQuantity: qty,
        })
      );
      setSnack("Created");
    }

    setOpen(false);
    setForm({ code: "", name: "", stockQuantity: "0" });
  }

  return (
  <Box sx={{ display: "grid", gap: 2 }}>

    <Box sx={{ px: 0.5, py: 0.5 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="h6">Raw Materials</Typography>
          <Typography color="text.secondary">Manage inventory inputs</Typography>
        </Box>

        <Button
          variant="contained"
          onClick={() => {
            setForm({ code: "", name: "", stockQuantity: "0" });
            setOpen(true);
          }}
        >
          New
        </Button>
      </Stack>
    </Box>

      <Card>
        <CardContent sx={{ height: 520 }}>
          {status === "failed" && <Alert severity="error">{error ?? "Failed to load"}</Alert>}
          <DataGrid
            rows={rows}
            columns={columns}
            loading={status === "loading"}
            disableRowSelectionOnClick
            getRowId={(r) => r.id}
            pageSizeOptions={[10, 25, 50, 100]}
            initialState={{ pagination: { paginationModel: { pageSize: 25, page: 0 } } }}
          />
        </CardContent>
      </Card>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>{isEdit ? "Edit raw material" : "New raw material"}</DialogTitle>
        <DialogContent sx={{ display: "grid", gap: 2, mt: 1 }}>
          <TextField
            label="Code"
            value={form.code}
            onChange={(e) => setForm((p) => ({ ...p, code: e.target.value }))}
            autoFocus
          />
          <TextField
            label="Name"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
          />
          <TextField
            label="Stock quantity"
            value={form.stockQuantity}
            onChange={(e) => setForm((p) => ({ ...p, stockQuantity: e.target.value }))}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={onSave}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={Boolean(snack)}
        autoHideDuration={2500}
        onClose={() => setSnack(null)}
        message={snack ?? ""}
      />
    </Box>
  );
}
