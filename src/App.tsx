
import './App.css';
import RouterApp from './router';
import 'swiper/css';
import 'swiper/css/pagination';

import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';


function App() {

  return (
    <ThemeProvider theme={theme} >
      <RouterApp/>
    </ThemeProvider>
  )
}

export default App
