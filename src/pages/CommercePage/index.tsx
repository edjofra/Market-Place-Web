import { Container, Box, Typography} from "@mui/material";
import { Header } from "../../components/features/Header";
import { CardProduct } from "../../components/CardProduct";
import { CardCategory } from "../../components/CardCategory";
import { InputSearch } from "../../components/features/ImputSearch";
import { Link } from "react-router-dom";


export function CommercePage(){
    

    const produtos = [
        {
            id: 1,
            nome: "Big Mac",
            descricao: "O clássico hambúrguer da McDonald's",
            preco: 10.99
        },
        {
            id: 2,
            nome: "McChicken",
            descricao: "Frango empanado com alface e maionese",
            preco: 8.99
        },
        {
            id: 3,
            nome: "McNuggets",      
            descricao: "Pedaços de frango empanados",
            preco: 6.99
        }
    ];

    return (
    <Box sx={{  backgroundColor: '#f5f5f5', width: '100%', height: '100%' }}>
        <Container >
            <Header/>
            <Box sx={{
                display: 'flex',
                gap: '20px',
                flexDirection: 'column',
                px: {xs: '0px', md: '150px'},
                marginTop: '20px'   
            }}>

                <Box sx={{display:"flex", justifyContent: 'space-between', justifyItems: 'center'}}>
                    <Box>
                        <Typography variant="h5" component="h5">MacDonald’s</Typography>
                        <Box sx={{display:'flex', flexDirection: 'row'}}>
                            <Typography sx={{color:'green'}}>Aberto</Typography>
    
                             <Typography>·</Typography>
                            <Typography>
                             Fecha 15:00</Typography>
                        </Box>
                            <Typography>Rua Amorizinete 302 - Centro</Typography>
                            <Typography>(88) 99999-9999</Typography>
                    </Box>

                    <Box component='img'
                    sx={{width:'75px', height: '80px', marginTop:'20px' }}
                    src="./mac-logo.png" 
                    alt="mac image">
                    </Box>
                </Box>

                <InputSearch/>

                <Box sx={{display: "flex",flexDirection: 'row', gap: 2}}>
                    <CardCategory label = 'Bebidas' active = {true}>
                    </CardCategory>
                    <CardCategory label = 'Quentinhas' active = {true} >
                    </CardCategory>
                    <Link to="/teste">
                        <CardCategory label = 'TESTE' active = {true} >
                    </CardCategory>

                    </Link>
                    
                
                </Box>

                <Box>
                    <Typography variant="h6" component="h6">Pratos do Dia</Typography>
                    </Box>

                    <Box sx={{ 
                        display: {xs:'grid', md:'flex'}, 
                        flexWrap: {xs:'nowrap', md:'wrap'}, 
                        gap: '10px',
                        gridTemplateColumns:{xs:'2fr 2fr', md: '1fr'}
                        } }>
                        
                        {produtos.map((produto) => (
                            <CardProduct 
                                key={produto.id} 
                                nome={produto.nome.toUpperCase()} 
                                descricao={produto.descricao} 
                                preco={produto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                            />
                        ))}

        
                        <CardProduct nome="Teste" descricao=" teste teste" preco=" $20.00"/>
                        <CardProduct nome="Teste" descricao=" teste teste" preco=" $20.00"/>
                        <CardProduct nome="Teste" descricao=" teste teste" preco=" $20.00"/>
                     
                    </Box>

                <Typography variant="h6" component="h6">Bebidas</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '10px'}}>
                
                        <CardProduct nome="Teste" imagem = './bebida.png' descricao=" teste teste" preco=" $20.00"/>
                        <CardProduct nome="Teste" imagem = './bebida.png' descricao=" teste teste" preco=" $20.00"/>
                        <CardProduct nome="Teste"  descricao=" teste teste" preco=" $20.00"/>
                <Box/>

                </Box>
            </Box>
        </Container>

    </Box>
        
    )
}