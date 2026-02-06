import { useState } from "react";
import type { ReactNode } from "react";

import { AnimatePresence, motion } from "framer-motion";

import {
  AppBar,
  Box,
  CssBaseline,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import FactoryIcon from "@mui/icons-material/Factory";
import Inventory2Icon from "@mui/icons-material/Inventory2";

const drawerWidth = 260;

type Route = "plan" | "products" | "raw-materials";

export function AppLayout({
  title,
  currentRoute,
  onNavigate,
  children,
}: {
  title: string;
  currentRoute: Route;
  onNavigate: (route: Route) => void;
  children: ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const drawerPaperSx = {
    boxSizing: "border-box",
    width: drawerWidth,
    bgcolor: "#6c677a",
    borderRight: "1px solid #E5E7EB",
  };

  const navItemSx = {
    mx: 1,
    my: 0.5,
    borderRadius: 2,
    "& .MuiListItemIcon-root": { color: "#c5bfd8", minWidth: 36 },
    "&:hover": { bgcolor: "rgba(124,92,255,0.10)" },
    "&.Mui-selected": {
      bgcolor: "rgba(124,92,255,0.16)",
      "&:hover": { bgcolor: "rgba(124,92,255,0.20)" },
      "& .MuiListItemText-primary": { fontWeight: 600 },
    },
  } as const;

  const drawer = (
    <Box>
      {/* Header da sidebar */}
      <Box
        sx={{
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
          flexShrink: 0,
        }}
      >
        <Box
          component="img"
          src="/inventoryplanner.png"
          alt="Inventory Planner"
          sx={{
            height: 26,
            width: "auto",
            objectFit: "contain",
            display: "block",
          }}
        />
      </Box>

      <Divider sx={{ my: 0 }} />

      {/* Menu */}
      <List sx={{ py: 0 }}>
        <ListItemButton
          selected={currentRoute === "plan"}
          onClick={() => {
            onNavigate("plan");
            setMobileOpen(false); // fecha no mobile ao navegar
          }}
          sx={navItemSx}
        >
          <ListItemIcon>
            <FactoryIcon />
          </ListItemIcon>
          <ListItemText primary="Production Plan" />
        </ListItemButton>

        <ListItemButton
          selected={currentRoute === "products"}
          onClick={() => {
            onNavigate("products");
            setMobileOpen(false);
          }}
          sx={navItemSx}
        >
          <ListItemIcon>
            <Inventory2Icon />
          </ListItemIcon>
          <ListItemText primary="Products" />
        </ListItemButton>

        <ListItemButton
          selected={currentRoute === "raw-materials"}
          onClick={() => {
            onNavigate("raw-materials");
            setMobileOpen(false);
          }}
          sx={navItemSx}
        >
          <ListItemIcon>
            <Inventory2Icon />
          </ListItemIcon>
          <ListItemText primary="Raw Materials" />
        </ListItemButton>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", bgcolor: "background.default", minHeight: "100vh" }}>
      <CssBaseline />

      {/* AppBar só no mobile (botão hamburger) */}
      <AppBar
        position="fixed"
        sx={{
          display: { xs: "block", md: "none" },
          bgcolor: "background.paper",
          color: "text.primary",
          boxShadow: "none",
          borderBottom: "1px solid #E5E7EB",
        }}
      >
        <Toolbar sx={{ minHeight: 56 }}>
          <IconButton edge="start" onClick={() => setMobileOpen(true)} aria-label="open navigation">
            <MenuIcon />
          </IconButton>

          <Typography variant="subtitle1" noWrap sx={{ fontWeight: 700 }}>
            {title}
          </Typography>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
        {/* Drawer mobile */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": drawerPaperSx,
          }}
        >
          {drawer}
        </Drawer>

        {/* Drawer desktop */}
        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: "none", md: "block" },
            "& .MuiDrawer-paper": drawerPaperSx,
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          overflow: "hidden",
          p: { xs: 2, md: 3 }, // padding responsivo
        }}
      >
        {/* Spacer no mobile pra não ficar atrás do AppBar */}
        <Toolbar sx={{ display: { xs: "block", md: "none" }, minHeight: 56 }} />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentRoute}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            style={{ height: "100%" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </Box>
    </Box>
  );
}
