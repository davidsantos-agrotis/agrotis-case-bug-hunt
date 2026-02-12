import { useState, useEffect } from 'react';
import { Box, Button, Typography, CircularProgress, Card, CardContent, Container } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import type { Safra } from '../../types';
import api from '../../services/api';
import Search from './components/Search';
import SafraTable from './components/Table';
import SafraForm from './components/Form';

export default function Safras() {
    const [safras, setSafras] = useState<Safra[]>([]);
    const [loading, setLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const filtroParams = {};

    const fetchSafras = async (params: any = {}) => {
        setLoading(true);
        try {
            const response = await api.get('/safra', { params });
            setSafras(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSafras(filtroParams);
    }, [filtroParams]);

    const handleSearch = (query: string) => {
        fetchSafras({ search: query });
    };

    return (
        <Container maxWidth="lg" sx={{ mx: 'auto' }}>
            <Card sx={{ borderRadius: 0, boxShadow: '0px 2px 4px rgba(0,0,0,0.1)' }}>
                <Box sx={{
                    bgcolor: '#00796B',
                    color: 'white',
                    p: 2,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <Box>
                        <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
                            Safras
                        </Typography>
                    </Box>
                    <Button
                        variant="text"
                        sx={{ color: 'white', fontWeight: 'bold' }}
                        startIcon={<AddIcon />}
                        onClick={() => setIsModalOpen(true)}
                    >
                        NOVA SAFRA
                    </Button>
                </Box>

                <CardContent>
                    <Search onSearch={handleSearch} />

                    <Box mt={3}>
                        {loading ? (
                            <Box display="flex" justifyContent="center" my={4}>
                                <CircularProgress />
                            </Box>
                        ) : (
                            <SafraTable data={safras} onSelect={(id) => console.log('Selected', id)} />
                        )}
                    </Box>
                </CardContent>
            </Card>

            <SafraForm open={isModalOpen} onClose={() => setIsModalOpen(false)} />

        </Container>
    );
}
