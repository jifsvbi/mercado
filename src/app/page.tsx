"use client";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ProductCard from "../components/ProductCard";
import products from "../utils/products";
import { Box, Grid, Toolbar } from "@mui/material";

export default function Home() {
  const addToCart = (product: any) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    // atualizar contador do CartButton ao navegar / recarregar
  };

  return (
    <Box sx={{ display: "flex" }}>
      <Navbar />
      <Sidebar />
      {/* Conteúdo principal */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        {/* Espaço igual ao Toolbar do appbar */}
        <Toolbar />
        <Grid container spacing={2} justifyContent="flex-start">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} addToCart={addToCart} />
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
