"use client";

import Link from "next/link";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import CartButton from "./CartButton";

const drawerWidth = 240;

export default function Navbar() {
  return (
    <AppBar
      position="fixed"
      sx={{
        width: `calc(100% - ${drawerWidth}px)`,
        ml: `${drawerWidth}px`,
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6" noWrap component="div">
          <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
            🛒 Meu Mercado
          </Link>
        </Typography>

        <Box>
          <Link href="/checkout" style={{ textDecoration: "none", color: "inherit", marginRight: 8 }}>
            <Button color="inherit">Checkout</Button>
          </Link>
          <CartButton />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
