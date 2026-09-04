// OrdersPage.tsx
import React, { useState } from "react";
import {
    Card,
    CardContent,
    CardMedia,
    Typography,
    Button,
    Grid,
    TextField,
    Box,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

// Tipagem explícita das props de um item
interface OrderItem {
    id: number;
    title: string;
    description: string;
    price: number;
    image?: string;
}

// Componente principal
const OrdersPage: React.FC = () => {
    const [items, setItems] = useState<OrderItem[]>([
        {
            id: 1,
            title: "Camarão com legumes e arroz",
            description: "Arroz Branco, Macarrão, Feijão, Farofa",
            price: 20,
            image:
                "https://via.placeholder.com/150", // imagem ilustrativa
        },
        {
            id: 2,
            title: "Camarão com legumes e arroz",
            description: "Colocar apenas Batatas invés de Aipim",
            price: 20,
            image:
                "https://via.placeholder.com/150", // imagem ilustrativa
        },
    ]);

    const [quantities, setQuantities] = useState<{ [key: number]: number }>({
        1: 1,
        2: 1,
    });

    // Funções para alterar quantidade
    const handleIncrease = (id: number) => {
        setQuantities((prev) => ({ ...prev, [id]: prev[id] + 1 }));
    };

    const handleDecrease = (id: number) => {
        setQuantities((prev) => ({
            ...prev,
            [id]: prev[id] > 1 ? prev[id] - 1 : 1,
        }));
    };

    const subtotal = items.reduce(
        (acc, item) => acc + item.price * quantities[item.id],
        0
    );

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" gutterBottom>
                Pedidos
            </Typography>

            <Grid container spacing={2}>
                {items.map((item) => (
                    <Grid  sx ={{ xs: 12, md: 6 }} key={item.id}>
                        <Card>
                            {item.image && (
                                <CardMedia
                                    component="img"
                                    height="140"
                                    image={item.image}
                                    alt={item.title}
                                />
                            )}
                            <CardContent>
                                <Typography variant="h6">{item.title}</Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {item.description}
                                </Typography>
                                <Typography variant="subtitle1" sx={{ mt: 1 }}>
                                    R$ {item.price.toFixed(2)}
                                </Typography>

                                <Box sx={{ display: "flex", alignItems: "center", mt: 2 }}>
                                    <Button
                                        variant="outlined"
                                        onClick={() => handleDecrease(item.id)}
                                    >
                                        <RemoveIcon />
                                    </Button>
                                    <Typography sx={{ mx: 2 }}>{quantities[item.id]}</Typography>
                                    <Button
                                        variant="outlined"
                                        onClick={() => handleIncrease(item.id)}
                                    >
                                        <AddIcon />
                                    </Button>
                                </Box>

                                <TextField
                                    fullWidth
                                    label="Observações"
                                    variant="outlined"
                                    size="small"
                                    sx={{ mt: 2 }}
                                />
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Box sx={{ mt: 3, textAlign: "right" }}>
                <Typography variant="h6">Subtotal: R$ {subtotal.toFixed(2)}</Typography>
            </Box>

            <Box sx={{ mt: 3, display: "flex", justifyContent: "space-between" }}>
                <Button variant="outlined" color="secondary">
                    Voltar
                </Button>
                <Button variant="contained" color="primary">
                    Continuar
                </Button>
            </Box>
        </Box>
    );
};

export default OrdersPage;
