import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow as MuiTableRow, Paper } from '@mui/material';
import type { Safra } from '../../../types';
import TableRow from './TableRow';

interface SafraTableProps {
    data: Safra[];
    onSelect: (id: number) => void;
}

export default function SafraTable({ data, onSelect }: SafraTableProps) {
    return (
        <TableContainer component={Paper}>
            <Table>
                <TableHead>
                    <MuiTableRow>
                        <TableCell>ID</TableCell>
                        <TableCell>Safra</TableCell>
                        <TableCell>Cultura</TableCell>
                        <TableCell>Início</TableCell>
                        <TableCell>Fim</TableCell>
                        <TableCell>Status</TableCell>
                    </MuiTableRow>
                </TableHead>
                <TableBody>
                    {data.map((safra) => (
                        <TableRow
                            key={safra.id}
                            safra={safra}
                            onClick={() => onSelect(safra.id)}
                        />
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
