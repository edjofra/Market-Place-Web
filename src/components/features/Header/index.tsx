import { ArrowBack, ShoppingCartOutlined } from "@mui/icons-material";
import { AppBar, Badge, Container, IconButton, Toolbar } from "@mui/material";
import { Link } from "react-router-dom";



export function Header({ esconderBotaoSalvar = false, voltarPath="/"} ) {  
  return (
    <Container sx={{paddingBottom:{ xs: '38px', md: '48px' }}}>
      <AppBar position="fixed" elevation={0} color="default" sx={{width:'100%', top:0, zIndex: 10 }}>
      <Toolbar sx={{display:'flex',  justifyContent: 'space-between',}}>
          <Link to={voltarPath} style={{ textDecoration: 'none', color:'inherit' }}>        
            <IconButton color="inherit">
              <ArrowBack />
            </IconButton>
          </Link>
          {!esconderBotaoSalvar && (
          <Link to="/orders" style={{ textDecoration: 'none' }}>
            <IconButton size="large" color="primary" sx={{marginRight:'10px'}}>
              <Badge>
                <ShoppingCartOutlined fontSize="small"/>
              </Badge>
            </IconButton>
          </Link>
          )}

      </Toolbar>
      </AppBar>
    </Container>
  );
}