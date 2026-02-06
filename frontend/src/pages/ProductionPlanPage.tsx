import { useEffect } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import { DataGrid } from "@mui/x-data-grid";
import type { GridColDef } from "@mui/x-data-grid";

import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchProductionPlan } from "../store/productionPlanSlice";

export function ProductionPlanPage() {
  const dispatch = useAppDispatch();
  const { data, status, error } = useAppSelector((s) => s.productionPlan);

  useEffect(() => {
    dispatch(fetchProductionPlan());
  }, [dispatch]);

  const columns: GridColDef[] = [
    { field: "productCode", headerName: "Code", flex: 0.6 },
    { field: "productName", headerName: "Product", flex: 1.6 },
    { field: "unitPrice", headerName: "Unit price", flex: 0.7 },
    { field: "suggestedQuantity", headerName: "Qty", flex: 0.5 },
    { field: "totalValue", headerName: "Total value", flex: 0.8 },
  ];

  const rows =
    data?.items.map((i) => ({
      id: i.productId,
      productCode: i.productCode,
      productName: i.productName,
      unitPrice: i.unitPrice,
      suggestedQuantity: i.suggestedQuantity,
      totalValue: i.totalValue,
    })) ?? [];

  const isLoading = status === "loading";

return (
  <Box sx={{ display: "grid", gap: 2 }}>
    {/* Header sem Card */}
    <Box sx={{ px: 0.5, py: 0.5 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="h6">Suggested Production</Typography>
          <Typography color="text.secondary">
            Total value: {data ? `${data.currency} ${data.grandTotalValue}` : "-"}
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={() => dispatch(fetchProductionPlan())}
          disabled={isLoading}
        >
          Refresh 
        </Button>
      </Stack>
    </Box>


      <Card>
        <CardContent sx={{ height: 420 }}>
          {isLoading && <CircularProgress />}
          {status === "failed" && <Alert severity="error">{error ?? "Failed to load plan"}</Alert>}
          {status === "succeeded" && (
            <DataGrid rows={rows} columns={columns} disableRowSelectionOnClick />
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
