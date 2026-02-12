import { useState } from 'react';
import { Dialog, DialogContent, TextField, Button, MenuItem, Box, Typography } from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import api from '../../../services/api';

interface SafraFormProps {
    open: boolean;
    onClose: () => void;
}

export default function SafraForm({ open, onClose }: SafraFormProps) {
    const [formData, setFormData] = useState({
        safra: '',
        cultura: '',
        dataInicio: '',
        dataFim: '',
        status: 'PLANEJADO'
    });

    const mutation = useMutation(
        (newSafra: any) => api.post('/safra', newSafra),
        {
            onSuccess: () => {
                onClose();
                setFormData({ safra: '', cultura: '', dataInicio: '', dataFim: '', status: 'PLANEJADO' });
            }
        }
    );

    const handleSubmit = () => {
        mutation.mutate(formData);
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="md"
            PaperProps={{
                sx: { borderRadius: 0 } // Square corners like Agrotis
            }}
        >
            {/* Agrotis Modal Header */}
            <Box sx={{
                bgcolor: '#00796B',
                color: 'white',
                p: 2,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <Typography variant="h6" component="div">
                    Safras / Novo Cadastro
                </Typography>
                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    sx={{
                        bgcolor: '#004D40', // Darker green for button
                        '&:hover': { bgcolor: '#00332a' }
                    }}
                >
                    SALVAR
                </Button>
            </Box>

            <DialogContent sx={{ p: 4, bgcolor: '#fff' }}>
                <Box display="flex" flexDirection="column" gap={3} mt={1}>
                    <TextField
                        label="Nome *"
                        fullWidth
                        variant="standard"
                        value={formData.safra}
                        onChange={(e) => setFormData({ ...formData, safra: e.target.value })}
                        InputProps={{ style: { fontSize: '1.2rem' } }}
                    />

                    <Box display="flex" gap={2}>
                        <TextField
                            label="Data Inicial *"
                            type="date"
                            fullWidth
                            variant="standard"
                            InputLabelProps={{ shrink: true }}
                            value={formData.dataInicio}
                            onChange={(e) => setFormData({ ...formData, dataInicio: e.target.value })}
                        />
                        <TextField
                            label="Data Final *"
                            type="date"
                            fullWidth
                            variant="standard"
                            InputLabelProps={{ shrink: true }}
                            value={formData.dataFim}
                            onChange={(e) => setFormData({ ...formData, dataFim: e.target.value })}
                        />
                    </Box>

                    <Box display="flex" gap={2}>
                        <TextField
                            label="Cultura *"
                            select
                            fullWidth
                            variant="standard"
                            value={formData.cultura}
                            onChange={(e) => setFormData({ ...formData, cultura: e.target.value })}
                        >
                            <MenuItem value="Soja">Soja</MenuItem>
                            <MenuItem value="Milho">Milho</MenuItem>
                            <MenuItem value="Algodão">Algodão</MenuItem>
                            <MenuItem value="Trigo">Trigo</MenuItem>
                        </TextField>

                        <TextField
                            label="Status *"
                            select
                            fullWidth
                            variant="standard"
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        >
                            <MenuItem value="ATIVO">ATIVO</MenuItem>
                            <MenuItem value="PLANEJADO">PLANEJADO</MenuItem>
                            <MenuItem value="FINALIZADO">FINALIZADO</MenuItem>
                            <MenuItem value="RASCUNHO">RASCUNHO</MenuItem>
                        </TextField>
                    </Box>
                </Box>
            </DialogContent>

            {/* Footer can be empty or just padding */}
            <Box pb={2} />
        </Dialog>
    );
}
