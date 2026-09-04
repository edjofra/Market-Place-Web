
import { Card, CardContent, Typography, Button } from "@mui/material";
import { useState } from "react";


type ColabProps = {
    id: number;
    nome: string;
    cargo: string;
    ativo: boolean;
};


export default function ColabCard(
    { id,
        nome,
        cargo,
        ativo }: ColabProps) {
            
    const [status, setStatus] = useState<"contratado" | "demitido" | null>(null);

    return (

        <Card sx={{

            padding: '12px',
            width: 360,
            height: 150,
            background: ativo ? '#62af84' : '#ef353563',
        }} >


            <CardContent sx={{
                margin: '0px',
                padding: '0px',


            }}>
                <Typography gutterBottom variant="h6" component="div">
                    ID: {id}
                </Typography>
                <Typography variant="body2" >
                    Nome: {nome}
                </Typography>
                <Typography gutterBottom variant="h6" sx={{ fontWeight: 'bold', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

                    Cargo: {cargo}

                </Typography>
                <Typography variant="body2">
                    Ativo: {ativo ? 'Sim' : 'Não'}
                </Typography>


                <Button
                    variant="contained"
                    sx={{
                        borderRadius: "100px",
                        background: status === "contratado" ? "#2bec7e" : "#ffffff",
                        color: "#03b527",
                        "&:hover": { background: "#E2EAFA" },
                    }}
                    onClick={() => setStatus("contratado")}
                >
                    {status === "contratado" ? "Contratado" : "Contratar ?"}
                </Button>

                {/* Botão Demitir */}
                <Button
                    variant="contained"
                    sx={{
                        borderRadius: "100px",
                        background: status === "demitido" ? "#fb2d2d7b" : "#ffffff",
                        color: "#fb2d2d",
                        "&:hover": { background: "#E2EAFA" },
                        marginLeft: "8px",
                    }}
                    onClick={() => setStatus("demitido")}
                >
                    {status === "demitido" ? "Demitido" : "Demitir ?"}
                </Button>


            </CardContent>
        </Card>

    )
}








