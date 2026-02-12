import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CssBaseline, Container, AppBar, Toolbar, Box, ThemeProvider, createTheme } from '@mui/material';
import Safras from './pages/Safras';
import { AgrotisLogo } from './components/AgrotisLogo';

const queryClient = new QueryClient();

const theme = createTheme({
  palette: {
    primary: {
      main: '#00796B',
      contrastText: '#fff',
    },
    background: {
      default: '#F5F5F5',
    },
    text: {
      primary: '#333333',
    }
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h6: {
      fontWeight: 600,
    }
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
          color: '#333333',
          boxShadow: '0px 1px 3px rgba(0,0,0,0.1)',
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          fontWeight: 'bold',
        }
      }
    }
  }
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <BrowserRouter>
          <CssBaseline />
          <AppBar position="static">
            <Toolbar sx={{ justifyContent: 'center', minHeight: '60px !important' }}>
              <AgrotisLogo />
            </Toolbar>
          </AppBar>

          <Box component="main" sx={{ flexGrow: 1, p: 3, width: '100%' }}>
            <Routes>
              <Route path="/" element={<Navigate to="/safras" replace />} />
              <Route path="/safras" element={<Safras />} />
            </Routes>
          </Box>
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
