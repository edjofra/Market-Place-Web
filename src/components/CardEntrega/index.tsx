import {Box, Button, Card, Typography } from "@mui/material";
import { useState } from "react";


type CardEntregaProps = {
  codigo: number;
  nome: string;
  telefone: string;
  endereco: string;
  numero: string;
  referencia: string;
  selecionado?: boolean;
 

  
  onEditar?: () => void;
  onSelecionar?: () => void;

};


export function CardEntrega({codigo, nome, telefone, endereco, numero, referencia, selecionado,  onEditar, onSelecionar}: CardEntregaProps ) {  
  
  
  let [marcado, setMarcado] = useState(false)
  const clicado = () => {
  setMarcado(!marcado);
  console.log(`AKi ${marcado} `);
  }

  
  return (
    
    <Card
        sx={{
          width: '100%',
          borderRadius: 4,
          backgroundColor: '#ffffffDD',
          boxShadow: 0,
          display: 'flex',
          flexDirection: 'column',
          padding: '20px',
          gap: '20px',
          height: 'stretch',
            
          border: selecionado ? '2px solid #B50303' : '2px solid transparent',
          cursor: 'pointer',
        }}
      >
      <Box sx={{display:'flex', flexDirection:'column', gap:'5px'}}>
        <Typography variant="h6" >
          {nome}
        </Typography>
        <Typography variant="subtitle1" >
          {telefone}
        </Typography>
        <Typography variant="subtitle1" >
          {endereco}, {numero}
        </Typography>
        <Typography variant="subtitle1" >
          {referencia}
        </Typography>
      </Box>
      
      
      <Box
        sx={{
          px: 0,
          mt: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: '10px',
        }}
      >
        <Button variant="text" sx={{color:'#00089C'}} onClick={onEditar}>Editar</Button>
        <Button 
          variant="contained" 
          color="primary"  
          sx={{
            background: marcado? '#B50303':'#E2EAFA', 
            color: marcado? '#FFFFFF':'#B50303', 
            '&:hover': {background:'#E2EAFA'}
            
          }} 
          onClick={clicado}>
            {marcado ? 'Selecionado' : 'Selecionar'}
        </Button>
      </Box>
 
    </Card>

  );
}

