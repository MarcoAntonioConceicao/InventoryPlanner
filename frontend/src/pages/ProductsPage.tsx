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
  createProduct,
  deleteProduct,
  fetchProducts,
  type Product,
  updateProduct,
} from "../store/productsSlice";
import { fetchRawMaterials } from "../store/rawMaterialsSlice";
import {
  createProductMaterial,
  deleteProductMaterial,
  fetchProductMaterials,
  updateProductMaterial,
} from "../store/productMaterialsSlice";

import { ProductEditDialog } from "./ProductEditDialog";

type CreateFormState = {
  code: string;
  name: string;
  unitPrice: string;
};

export function ProductsPage() {
  const dispatch = useAppDispatch();

  const { items: products, status, error } = useAppSelector((s) => s.products);
  const rawMaterials = useAppSelector((s) => s.rawMaterials.items);
  const productMaterials = useAppSelector((s) => s.productMaterials.items);

  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  const [snack, setSnack] = useState<string | null>(null);

  const [createForm, setCreateForm] = useState<CreateFormState>({
    code: "",
    name: "",
    unitPrice: "0",
  });

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchRawMaterials());
    dispatch(fetchProductMaterials());
  }, [dispatch]);

  const columns: GridColDef<Product>[] = useMemo(
    () => [
      { field: "code", headerName: "Code", flex: 0.6, minWidth: 120 },
      { field: "name", headerName: "Name", flex: 1.4, minWidth: 220 },
      { field: "unitPrice", headerName: "Unit price", flex: 0.6, minWidth: 140 },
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
                setSelectedProduct(params.row);
                setEditOpen(true);
              }}
            >
              <EditIcon fontSize="small" />
            </IconButton>

            <IconButton
              size="small"
              onClick={async () => {
                if (!confirm(`Delete product "${params.row.code}"?`)) return;
                await dispatch(deleteProduct(params.row.id));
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

  async function onCreate() {
    if (!createForm.code.trim() || !createForm.name.trim()) {
      setSnack("Code and Name are required");
      return;
    }

    const price = Number(createForm.unitPrice);
    if (Number.isNaN(price) || price < 0) {
      setSnack("Unit price must be a number >= 0");
      return;
    }

 const action = await dispatch(
  createProduct({
    code: createForm.code.trim(),
    name: createForm.name.trim(),
    unitPrice: price,
  })
);

if (createProduct.fulfilled.match(action)) {
  setSnack("Created");
  setCreateOpen(false);
  setCreateForm({ code: "", name: "", unitPrice: "0" });

  // abre o editor completo (com BOM) no produto recém-criado
  setSelectedProduct(action.payload);
  setEditOpen(true);
} else {
  setSnack("Failed to create product");
}


    setSnack("Created");
    setCreateOpen(false);
    setCreateForm({ code: "", name: "", unitPrice: "0" });
  }

 return (
  <Box sx={{ display: "grid", gap: 2 }}>
 
    <Box sx={{ px: 0.5, py: 0.5 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="h6">Products</Typography>
          <Typography color="text.secondary">
            Manage catalog items and bill of materials
          </Typography>
        </Box>

        <Button
          variant="contained"
          onClick={() => {
            setCreateForm({ code: "", name: "", unitPrice: "0" });
            setCreateOpen(true);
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
            rows={products}
            columns={columns}
            loading={status === "loading"}
            disableRowSelectionOnClick
            getRowId={(r) => r.id}
            pageSizeOptions={[10, 25, 50, 100]}
            initialState={{ pagination: { paginationModel: { pageSize: 25, page: 0 } } }}
          />
        </CardContent>
      </Card>

      {/* CREATE dialog (simple) */}
      <Dialog open={createOpen} onClose={() => setCreateOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>New product</DialogTitle>
        <DialogContent sx={{ display: "grid", gap: 2, mt: 1 }}>
          <TextField
            label="Code"
            value={createForm.code}
            onChange={(e) => setCreateForm((p) => ({ ...p, code: e.target.value }))}
            autoFocus
          />
          <TextField
            label="Name"
            value={createForm.name}
            onChange={(e) => setCreateForm((p) => ({ ...p, name: e.target.value }))}
          />
          <TextField
            label="Unit price"
            value={createForm.unitPrice}
            onChange={(e) => setCreateForm((p) => ({ ...p, unitPrice: e.target.value }))}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={onCreate}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* EDIT dialog (details + BOM) */}
      <ProductEditDialog
        open={editOpen}
        product={selectedProduct}
        rawMaterials={rawMaterials}
        productMaterials={productMaterials}
        onClose={() => {
          setEditOpen(false);
          setSelectedProduct(null);
        }}
        onSaveProduct={async (p) => {
          await dispatch(updateProduct(p));
          setSnack("Updated");
        }}
        onAddMaterial={async (pm) => {
          await dispatch(createProductMaterial(pm));
          setSnack("Material added");
        }}
        onUpdateMaterial={async (pm) => {
          await dispatch(updateProductMaterial(pm));
          setSnack("Material updated");
        }}
        onDeleteMaterial={async (id) => {
          await dispatch(deleteProductMaterial(id));
          setSnack("Material removed");
        }}
      />

      <Snackbar
        open={Boolean(snack)}
        autoHideDuration={2500}
        onClose={() => setSnack(null)}
        message={snack ?? ""}
      />
    </Box>
  );
}
