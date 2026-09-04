import { Header } from "../../components/features/Header";
import { Container, Box, Typography} from "@mui/material";
import { TesteComp } from "../../components/TesteComp";





export function TestePage(){
    
    return (
        <Container >
            <Header esconderBotaoSalvar={true}/>
            <Box sx={{
                display: 'flex',
                gap: '20px',
                flexDirection: 'column',
                px: {xs: '0px', md: '150px'},
                marginTop: '20px'   
            }}>
                <Typography variant="h5" component="h5">TESTE</Typography>
                <TesteComp
                    imagem = './homi-img.jpg'
                    nome="John Pierre"
                    idade={30}
                    doador={true}
                    proficao="Engenheiro"
                />
                <TesteComp
                    imagem = './foto-pessoa2.webp'
                    nome="Jseph Oliveira"
                    idade={33}
                    doador={false}
                    proficao="Motorista"
                />
            </Box>
        </Container>
    )
}