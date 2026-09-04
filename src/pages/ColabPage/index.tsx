import { Header } from "../../components/features/Header";
import { Container, Box, Typography } from "@mui/material";

import ColabCard from "../ColabCard";





export function ColabPage() {

    const colaboradores = [
        {
            id: 1,
            nome: "Ana",
            cargo: "Desenvolvedora",
            ativo: true
        },
        {
            id: 2,
            nome: "Carlos",
            cargo: "QA",
            ativo: false
        },
        {
            id: 3,
            nome: "Marina",
            cargo: "UX Designer",
            ativo: true
        },
        {
            id: 4,
            nome: "João",
            cargo: "Desenvolvedor Backend",
            ativo: true
        },
        {
            id: 5,
            nome: "Fernanda",
            cargo: "Product Owner",
            ativo: true
        },
        {
            id: 6,
            nome: "Ricardo",
            cargo: "Scrum Master",
            ativo: false
        },
        {
            id: 7,
            nome: "Patrícia",
            cargo: "DevOps",
            ativo: true
        },
        {
            id: 8,
            nome: "Lucas",
            cargo: "Desenvolvedor Frontend",
            ativo: false
        },
        {
            id: 9,
            nome: "Juliana",
            cargo: "Analista de Negócios",
            ativo: true
        },
        {
            id: 10,
            nome: "Roberto",
            cargo: "Arquiteto de Software",
            ativo: true
        },
        {
            id: 11,
            nome: "Camila",
            cargo: "QA",
            ativo: true
        },
        {
            id: 12,
            nome: "Thiago",
            cargo: "Desenvolvedor Full Stack",
            ativo: false
        },
        {
            id: 13,
            nome: "Amanda",
            cargo: "UX Researcher",
            ativo: true
        },
        {
            id: 14,
            nome: "Felipe",
            cargo: "Tech Lead",
            ativo: true
        },
        {
            id: 15,
            nome: "Beatriz",
            cargo: "Analista de Dados",
            ativo: false
        },
        {
            id: 16,
            nome: "Rafael",
            cargo: "Desenvolvedor Mobile",
            ativo: true
        },
        {
            id: 17,
            nome: "Larissa",
            cargo: "Product Designer",
            ativo: true
        },
        {
            id: 18,
            nome: "Gustavo",
            cargo: "Administrador de Banco de Dados",
            ativo: false
        },
        {
            id: 19,
            nome: "Vanessa",
            cargo: "Analista de Sistemas",
            ativo: true
        },
        {
            id: 20,
            nome: "Bruno",
            cargo: "Desenvolvedor Frontend",
            ativo: true
        }
    ];
    const impares = colaboradores.filter((c) => c.id % 2 !== 0);
    const aqulesLa = impares.slice(0,3)
    return (
        <Container >
            <Header esconderBotaoSalvar={true} />
            <Box sx={{
                display: 'flex',
                gap: '20px',
                flexDirection: 'column',
                px: { xs: '0px', md: '150px' },
                marginTop: '20px'
            }}>
            
            <Typography variant="h5" component="h5">TESTE</Typography>


                {aqulesLa.map((colaborador) => (
                    <ColabCard
                        id={colaborador.id}
                        nome={colaborador.nome}
                        cargo={colaborador.cargo}
                        ativo={colaborador.ativo}
                    />
                ))}
            </Box>
        </Container>
    )
}