
import { Header } from "../../components/features/Header";
import {  Box, Container,Typography, Button, InputBase } from "@mui/material";

import { AddShoppingCart } from "@mui/icons-material";
import { InputCounter } from "../../components/features/InputCounter";
import { CheckboxOpcao } from "../../components/features/CheckboxOpcao";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from 'swiper/modules';
import { Link } from "react-router-dom";





export function ProductPage(){
const comidasAcompanhamentos = [{nome: 'Arroz', habilitado: true}, 
    {nome: 'Feijão', habilitado: false}, 
    {nome: 'Macarrao', habilitado: false}, 
    {nome: ' Farofa', habilitado: false}]
    return ( 
        <Container>
            <Header/>
            <Box sx={{  
                px: {xs: '0px', md: '150px'},
                display: 'flex',
                flexDirection: {xs: 'column', md: 'row'},
                gap: '20px',
                }}>
                <Box sx={{ width: {xs: '100%', md: '50%'}}}>
                    <Swiper  
                    modules={[Pagination]} 
                    pagination={{ clickable: true }}
                    slidesPerView={1}>
                        <SwiperSlide>
                            <Box component="img" sx={{width:'100%', height: 300, objectFit: 'contain'}} src="/food01.png" alt="Logo Comércio" />
                        </SwiperSlide>
                        <SwiperSlide>
                            <Box component="img" sx={{width:'100%', height: 300, objectFit: 'contain'}} src="/bebida.png" alt="Logo Comércio" />
                        </SwiperSlide>
                    </Swiper>

                </Box>

                <Box sx={{ 
                        display: 'flex', 
                        flexDirection: 'column', 
                        gap:'10px', 
                        p:2, 
                        width: {xs: '100%', md: '50%'},}}>
                        <Typography variant="h5" color="primary">
                            20.00
                        </Typography>

                        <Typography variant="h5">
                            Nome
                        </Typography>
                        
                        <Typography>
                            produto.descricao,   produto.descricao,   produto.descricao,   produto.descricao,   produto.descricao, 
                        </Typography>
                
                        <Box sx={{display:'flex', justifyContent: 'center'}}>
                            <InputCounter  min={1} max={ 10} initialValue={1}/>
                        </Box>

                        <Box sx={{display:'flex', flexDirection: 'column', gap: '3px'}}>
                            {comidasAcompanhamentos.map((item: {nome: string, habilitado: boolean}) => 
                                    <CheckboxOpcao label={item.nome} checked={item.habilitado}/>
                                ) 
                            }
                        </Box>

                    <InputBase 
                    sx={{
                        p:2,
                        backgroundColor: 'white',
                        borderRadius: '10px',
                        boxShadow: '0px 2px 3px rgba(0, 0, 0, 0.2)',
                    }} 
                    fullWidth placeholder="Observações ..." multiline minRows={3}/>   

                    <Box sx={{display:'flex', flexDirection: 'row', justifyContent: 'space-between'}}>
                        <Link to="/pedido"><Button variant="contained" color="primary"  sx={{borderRadius: '100px',background:'#E2EAFA', color: '#B50303', '&:hover': {background:'#E2EAFA'}}}>Comprar</Button></Link>

                        <Link to="/delivery"><Button variant="contained" sx={{borderRadius: '100px',background:'#B50303', color: '#E2EAFA', '&:hover': {background:'#B50303', }}}  startIcon={<AddShoppingCart />} >Adicionar</Button></Link>
                        
                    </Box>
                </Box>
            </Box>
        </Container>
    )
}
