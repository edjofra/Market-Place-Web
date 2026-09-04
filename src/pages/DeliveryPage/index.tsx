import { Box, Button, Container, Divider, Modal, Typography } from "@mui/material";
import { Add, PlusOne } from "@mui/icons-material";
import { useState } from "react";

import { Link } from "react-router-dom";
import { CardProduct } from "../../components/CardProduct";
import { CardEntrega } from "../../components/CardEntrega";
import { InputStepper } from "../../components/features/InputStepper";





export function DeliveryPage() {


    
    const entregas = [
        { codigo: 1, nome: 'João', telefone: '7199999-9999', endereco: 'Rua A', numero: '123', referencia: 'Perto do mercado' },
        { codigo: 2, nome: 'Maria', telefone: '7198888-8888', endereco: 'Rua B', numero: '456', referencia: 'Ao lado da escola' },
    ];

    return (

        <Container sx={{ padding: '10px' }}>
            <InputStepper posicao={1}></InputStepper>

            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    px: { xs: '0px', md: '150px' },
                }}>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <Typography variant="h5">Endereço de Entrega</Typography>

                    <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: '10px' }}>
                        {entregas.map((entrega) => (
                            <CardEntrega
                                key={entrega.codigo}
                                {...entrega}
                                selecionado={false}
                                onSelecionar={() => console.log(`Selecionar entrega ${entrega.codigo}`)}
                                onEditar={() => null}
                                   
                            />
                        ))}
                    </Box>

                </Box>

                <Box sx={{ width: "100%", display: "flex", justifyContent: "center" }}>
                    <Button variant="text" onClick={() => null} sx={{ color: '#00089C' }} startIcon={<Add />}>Adicionar Endereço</Button>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: { xs: 'space-between', md: 'flex-end' }, gap: '10px' }}>

                    <Link to="/product">
                        <Button variant="contained" color="primary" sx={{ background: '#E2EAFA', color: '#B50303', '&:hover': { background: '#E2EAFA' } }}>Voltar</Button>
                    </Link>

                    <Link to="/payment">
                        <Button variant="contained">Continuar</Button>
                    </Link>
                </Box>

            </Box>

        </Container>




    )
}
