import { ArrowForward,  } from "@mui/icons-material";
import { Box, Card, CardMedia, CardContent, Typography, IconButton } from "@mui/material";
import { Link } from "react-router-dom";

type ProdutoProps = {
    imagem?: string;
    nome: string;
    descricao: string;
    preco: string;
};

export function CardProduct(
    {
    imagem, 
    nome, 
    descricao, 
    preco}:ProdutoProps) {
    return (

    <Card sx={{

        padding:'12px',
        width: '150px' 
     
    }} >
          
        
        <Box sx={{
   
            borderRadius: 3,
            width: 160,
            height: 160,  
                
            }}>
                <CardMedia
                    component="img"
                    image={imagem?imagem:'./food01.png'}
                    title="food image"
                    sx={{ width: '100%', height: '100%', borderRadius: '15px' }}
            />
        </Box>
    
            <CardContent sx = {{ 
                margin:'0px', 
                padding:'0px', 
                '&:last-child':{paddingBottom:'0px'}
                }}>
                <Typography gutterBottom variant="h6" component="div">
                {nome}
                </Typography>
                <Typography  variant="body2" sx={{ color: 'text.secondary' }}>
                    {descricao}
                </Typography>
                <Typography gutterBottom variant="h6" sx= {{fontWeight: 'bold', display: 'flex',justifyContent:'space-between', alignItems: 'center'}}>
                    
                    {preco}
                    <Link to="/product" style={{ textDecoration: 'none', color:'inherit' }}>
                        <IconButton color="primary">
                            <ArrowForward />
                        </IconButton> 
                    </Link>
                     
                </Typography>
                
            </CardContent>

        </Card>
     
    )
}