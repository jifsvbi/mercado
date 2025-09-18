"use client";

import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { List, ListItem, ListItemText, Typography, Button } from "@mui/material";

export default function Carrinho() {
  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
  }, []);

  const limparCarrinho = () => {
    localStorage.removeItem("cart");
    setCart([]);
  };

  return (
    <div>
      <Navbar />
      <Typography variant="h5" sx={{ m: 2 }}>
        Carrinho
      </Typography>
      <List>
        {cart.map((item, i) => (
          <ListItem key={i}>
            <ListItemText primary={item.name} secondary={`R$ ${item.price}`} />
          </ListItem>
        ))}
      </List>
      <Button variant="contained" color="secondary" sx={{ m: 2 }} onClick={limparCarrinho}>
        Limpar Carrinho
      </Button>
    </div>
  );
}
