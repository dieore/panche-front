import { useState, useEffect } from 'react';
import saleService from '../../services/saleService';
import { Title } from 'react-admin';
import {
    TableContainer,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    Paper,
    Typography,
    Toolbar,
} from '@material-ui/core';

const styles = {
    toolbar: {
        display: "flex",
        justifyContent: "space-around",
        marginTop: 20,
        marginBottom: 20
    },
    toolbarData: {
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
    },
    finalRow: {
        borderTop: "2px solid black"
    },
    bold: {
        fontWeight: "bold"
    },
    table: {
        marginTop: 20,
    }
};

export default function Show({ id, isModal }) {
    const [sale, setSale] = useState({});

    const getSale = async () => {
        const sale = await saleService.findById(id);
        setSale(sale.data);
    };

    useEffect(() => {
        getSale();
    }, [])

    return (
        <>
            {!isModal && <Title title="Detalle de venta" />}
            {sale?.fiado && <Typography variant="button" style={{ fontSize: 11, color: "blue" }}>*Venta fiada. El stock de esta venta, ya ha sido descontado en otra oportunidad.</Typography>}
            <TableContainer component={isModal ? "div" : Paper} style={styles.toolbar}>
                <Typography variant="button">Fecha: <span style={styles.bold}>{new Date(sale.fecha).toLocaleDateString()}</span></Typography>
                <Typography variant="button">Hora: <span style={styles.bold}>{new Date(sale.fecha).toLocaleTimeString()}</span></Typography>
            </TableContainer>
            <TableContainer component={isModal ? "div" : Paper}>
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
                            sale.productos && (
                                sale.productos.map(p => (
                                    <TableRow key={p.id} hover>
                                        <TableCell>{p.nombre}</TableCell>
                                        <TableCell>x {p.cantidad}</TableCell>
                                        <TableCell>${p.precio ? p.precio : p.total}</TableCell>
                                        <TableCell>${p.precio ? p.precio * p.cantidad : p.total * p.cantidad}</TableCell>
                                    </TableRow>
                                ))
                            )
                        }
                        <TableRow style={styles.finalRow}>
                            <TableCell></TableCell>
                            <TableCell></TableCell>
                            <TableCell style={styles.bold}>TOTAL</TableCell>
                            <TableCell style={styles.bold}>${sale.total}</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    )
}
