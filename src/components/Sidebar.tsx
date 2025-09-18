"use client";

import * as React from "react";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import HomeIcon from "@mui/icons-material/Home";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import CategoryIcon from "@mui/icons-material/Category";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import { Divider, Toolbar } from "@mui/material";
import Link from "next/link";

const drawerWidth = 240;

export default function Sidebar() {
  const items = [
    { text: "Home", href: "/", icon: <HomeIcon /> },
    { text: "Produtos", href: "/produtos", icon: <CategoryIcon /> },
    { text: "Carrinho", href: "/carrinho", icon: <ShoppingCartIcon /> },
    { text: "Ofertas", href: "/ofertas", icon: <LocalOfferIcon /> },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" },
      }}
    >
      {/* Mantém altura com o AppBar */}
      <Toolbar />
      <Divider />
      <List>
        {items.map((item) => (
          <ListItem key={item.text} disablePadding>
            <Link href={item.href} style={{ textDecoration: "none", color: "inherit", width: "100%" }}>
              <ListItemButton>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </Link>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}
