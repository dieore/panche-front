import { List, Datagrid, TextField, BooleanField, DeleteButton, DateField, useNotify, BulkDeleteButton } from 'react-admin';
import {
    Button,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    Typography,
    TableContainer,
    Dialog,
    DialogActions
} from '@material-ui/core';
import VisibilityIcon from '@material-ui/icons/Visibility';
import { useState } from 'react';
import fiadoService from '../../services/fiadoService';
import saleService from '../../services/saleService';
import { useEffect, Fragment } from 'react';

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
    const [isAdmin, setIsAdmin] = useState(false);

    const checkAdmin = () => {
        const lbtoken = JSON.parse(localStorage.getItem("lbtoken"));

        if (lbtoken?.value.userId === "618987496d0bdf0016ebe17a") {
            setIsAdmin(true);
        }
    };

    useEffect(() => {
        checkAdmin();
    }, []);

    return (
        <List {...props} bulkActionButtons={isAdmin ? <PostBulkActionButtons /> : false}>
            <Datagrid>
                <TextField source='cliente' />
                <DateField source='concesion' label="Se fió el" showTime />
                <BooleanField source="pago" label="¿Pagó?" />
                <TextField source='total' />
                <ShowButton props={props} />
                {
                    isAdmin && <DeleteButton />
                }
            </Datagrid>
        </List>
    )
};

const PostBulkActionButtons = props => (
    <Fragment>
        {/* default bulk delete action */}
        <BulkDeleteButton {...props} />
    </Fragment>
);

const ShowButton = (props) => {
    const [open, setOpen] = useState(false);
    const notify = useNotify();
    console.log(props)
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
                        <Typography variant="button">Cliente: <span style={styles.bold}>{props.record.cliente}</span></Typography>
                        <Typography variant="button">Se fió el: <span style={styles.bold}>{new Date(props.record.concesion).toLocaleDateString()} - {new Date(props.record.concesion).toLocaleTimeString()}</span></Typography>
                        <Typography variant="button"><span style={{ ...styles.bold, color: props.record.pago ? "green" : "red" }}>{props.record.pago ? "Abonado el " + new Date(props.record.liquido).toLocaleDateString() + " " + new Date(props.record.liquido).toLocaleTimeString() : "Adeuda"}</span></Typography>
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
                                    <TableCell style={styles.bold}>${props.record.total}</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
                {
                    !props.record.pago && (
                        <DialogActions>
                            <Button
                                variant="contained"
                                color="primary"
                                onClick={async () => {
                                    if (JSON.parse(localStorage.getItem("register"))) {
                                        const yes = window.confirm("Desea confirmar el cobro?");

                                        if (yes) {
                                            await fiadoService.patch(props.record.id, { pago: true, liquido: new Date() });
                                            const newSale = { fecha: new Date(), productos: props.record.productos, total: props.record.total, fiado: true };
                                            await saleService.create(newSale);
                                            window.location.reload();
                                            notify("Se cobró la venta");
                                        }
                                    } else {
                                        notify("Para operar, debe abrir la caja");
                                    }
                                }}
                            >
                                Cobrar
                            </Button>
                        </DialogActions>
                    )
                }
            </Dialog>
        </>
    )
}