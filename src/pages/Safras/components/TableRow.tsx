import { TableRow as MuiTableRow, TableCell } from '@mui/material';
import type { Safra } from '../../../types';

interface TableRowProps {
    safra: Safra;
    onClick: () => void;
}

export default function TableRow({ safra, onClick }: TableRowProps) {
    console.log(`Render Row ${safra.id}`);

    return (
        <MuiTableRow hover onClick={onClick} style={{ cursor: 'pointer' }}>
            <TableCell>{safra.id}</TableCell>
            <TableCell>{safra.safra}</TableCell>
            <TableCell>{safra.cultura}</TableCell>
            <TableCell>
                {new Date(safra.dataInicio).toLocaleDateString('pt-BR')}
            </TableCell>
            <TableCell>{safra.dataFim ? new Date(safra.dataFim).toLocaleDateString('pt-BR') : '-'}</TableCell>
            <TableCell>{safra.status}</TableCell>
        </MuiTableRow>
    );
}
