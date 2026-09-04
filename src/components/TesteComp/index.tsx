
import { Box, Card, CardMedia, CardContent, Typography, Button } from "@mui/material";
import { useState } from "react";

type IdentidadeProps = {
    imagem?: string;
    nome: string;
    idade: number;
    doador: boolean;
    proficao?: string;
};

export function TesteComp(
    {
    imagem, 
    nome, 
    idade, 
    doador, 
    proficao }:IdentidadeProps) {
    
    let [marcado, setMarcado] = useState(false)
    
    const clicado = () => {
    setMarcado(!marcado);
    console.log(`AKi ${marcado} `);
    }
    
    
    return (

    <Card sx={{

        padding:'12px',
        width: 360,
        height: 490,  
    }} >
    
        <Box sx={{
            borderRadius: 3,
            width: 360,
            height: 350,
                
            }}>
            <CardMedia
                    component="img"
                    image={imagem?imagem:'./pessoa-desconhecida.jpg'}
                    title="pessoa image"
                    sx={{ width: '100%', height: '100%', borderRadius: '15px' }}
            />
        </Box>
    
        <CardContent sx = {{ 
                margin:'0px', 
                padding:'0px', 
                 background: marcado? '#62af84':'#E2EAFA',
              
                }}>
                <Typography gutterBottom variant="h6" component="div">
                Nome: {nome}
                </Typography>
                <Typography  variant="body2" >
                    Idade: {idade} anos
                </Typography>
                <Typography gutterBottom variant="h6" sx= {{fontWeight: 'bold', display: 'flex',justifyContent:'space-between', alignItems: 'center'}}>
                   
                Profissão: {proficao}
                   
                </Typography>
                  <Typography  variant="body2">
                     Doador: {doador ? 'Sim' : 'Não'}
                </Typography>

                

                    <Button variant="contained" color="primary"  sx={{borderRadius: '100px',background:'#E2EAFA', color: '#03b527', '&:hover': {background:'#E2EAFA'}}} onClick={clicado}>
                        {marcado ? 'Contratado'  : 'Contratar ?'}
                
                    </Button>
         
                

        </CardContent>

        

        </Card>
     
    )
}