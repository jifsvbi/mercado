"use client";

import { Card, CardContent, CardMedia, Typography, Button } from "@mui/material";

export default function ProductCard({ product, addToCart }: any) {
  return (
    <Card sx={{ maxWidth: 300, borderRadius: "16px", m: 2 }}>
      <CardMedia
        component="img"
        height="180"
        image={product.image}
        alt={product.name}
      />
      <CardContent>
        <Typography variant="h6">{product.name}</Typography>
        <Typography variant="body2" color="text.secondary">
          R$ {product.price.toFixed(2)}
        </Typography>
        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 2 }}
          onClick={() => addToCart(product)}
        >
          Adicionar
        </Button>
      </CardContent>
    </Card>
  );
}
