import { List, Datagrid, TextField, DateField, DeleteButton } from 'react-admin';
import { useEffect, useState } from 'react';
import {
    Button,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    Typography,
    TableContainer,
    Dialog
} from '@material-ui/core';
import VisibilityIcon from '@material-ui/icons/Visibility';

const styles = {
    bold: {
        fontWeight: "bold"
    },
    finalRow: {
        borderTop: "2px solid black"
    },
    toolbar: {
        display: "flex",
        justifyContent: "space-around",
        marginBottom: 20
    }
}

export default function ListProduct(props) {
    return (
        <List {...props} sort={{ field: 'alta', order: 'DESC' }}>
            <Datagrid>
                <TextField source='nombre' />
                <TextField source='total' label="Precio promoción" />
                <DateField source='alta' />
                <ShowButton props={props} />
                <DeleteButton />
            </Datagrid>
        </List>
    )
};

const ShowButton = (props) => {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button
                onClick={() => {
                    setOpen(true);
                }}
                size="small"
            >
                <VisibilityIcon fontSize="small" style={{ marginRight: 5 }} />
                MOSTRAR
            </Button>
            <Dialog fullWidth maxWidth="md" open={open} onClose={() => setOpen(false)}>
                <div style={{ padding: 30 }}>
                    <TableContainer style={styles.toolbar}>
                        <Typography variant="button"><span style={styles.bold}>{props.record.nombre}</span></Typography>
                        <Typography variant="button">Se creó el: <span style={styles.bold}>{new Date(props.record.alta).toLocaleDateString()}</span></Typography>
                    </TableContainer>
                    <TableContainer style={styles.table}>
                        <Table size="small">
                            <TableHead>
                                <TableRow>
                                    <TableCell style={styles.bold}>Producto</TableCell>
                                    <TableCell style={styles.bold}>Cantidad</TableCell>
                                    <TableCell style={styles.bold}>Precio Unitario</TableCell>
                                    <TableCell style={styles.bold}>Importe</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {
                                    props.record.productos && (
                                        props.record.productos.map(p => (
                                            <TableRow key={p.id} hover>
                                                <TableCell>{p.nombre}</TableCell>
                                                <TableCell>x {p.cantidad}</TableCell>
                                                <TableCell>${p.precio}</TableCell>
                                                <TableCell>${p.precio * Number(p.cantidad)}</TableCell>
                                            </TableRow>
                                        ))
                                    )
                                }
                                <TableRow style={styles.finalRow}>
                                    <TableCell></TableCell>
                                    <TableCell></TableCell>
                                    <TableCell style={styles.bold}>TOTAL PRECIO PROMOCIONAL</TableCell>
                                    <TableCell style={styles.bold}>${props.record.total}</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            </Dialog>
        </>
    )
}
