import { List, Datagrid, TextField, useNotify, DeleteButton, BulkDeleteButton, DateField } from 'react-admin';
import { Button, Dialog, DialogActions, TextField as Text, DialogContent, DialogTitle, DialogContentText } from '@material-ui/core';
import { useEffect, useState, Fragment } from 'react';
import OutcomeService from '../../services/outcomeService.js';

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
        <List {...props} bulkActionButtons={isAdmin ? <PostBulkActionButtons /> : false} sort={{ field: 'fecha', order: 'DESC' }}>
            <Datagrid>
                <TextField source='total' />
                <TextField source='motivo' />
                <DateField source='fecha' showTime />
                {isAdmin && <DeleteButton />}
                {/* <NullOutcome {...props} /> */}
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

const NullOutcome = ({ record }) => {
    const [obs, setObs] = useState(null);
    const [isNull, setIsNull] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const notify = useNotify();

    useEffect(() => {
        isOutcomeNull();
    }, [])

    const isOutcomeNull = async () => {
        const isNull = await OutcomeService.findById(record.id);
        if (isNull.status === 200) {
            if (isNull.data.anulado) {
                setIsNull(true);
                setObs(isNull.data.observacion);
            };
        }
    };

    const handleNullOutcome = async () => {
        if (!obs.length) {
            return;
        }

        const nullOutcome = await OutcomeService.patch(record.id, { anulado: true, observacion: obs });

        if (nullOutcome.status === 200) {
            isOutcomeNull();
            setIsOpen(false);
            notify("Egreso anulado");
        };
    };

    const handleChangeObs = (e) => {
        const { value } = e.target;
        setObs(value);
    };

    return (
        <>
            <Button
                style={{ color: isNull ? "red" : null }}
                onClick={() => {
                    if (isNull) {
                        setIsOpen(true);
                    } else {
                        const res = window.confirm("¿Seguro desea anular?");
                        if (res) setIsOpen(true);
                    }
                }}
            >
                {isNull ? "Anulado | Ver" : "Anular"}
            </Button>
            <Dialog fullWidth open={isOpen} onClose={() => setIsOpen(false)}>

                {
                    isNull ? (
                        <DialogContent style={{ textAlign: "center" }}>
                            <DialogTitle>Motivo</DialogTitle>
                            <DialogContentText>{obs}</DialogContentText>
                            <DialogActions>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    onClick={() => setIsOpen(false)}
                                    size="small"
                                >
                                    Cerrar
                                </Button>
                            </DialogActions>
                        </DialogContent>
                    ) : (
                        <DialogContent style={{ height: 250, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                            <DialogTitle style={{ textAlign: "center" }}>Ingrese motivo</DialogTitle>
                            <Text style={{ margin: 30 }} variant="outlined" onChange={handleChangeObs} />
                            <DialogActions>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    onClick={() => handleNullOutcome()}
                                    size="small"
                                >
                                    Guardar
                                </Button>
                            </DialogActions>
                        </DialogContent>
                    )
                }
            </Dialog>
        </>
    )
};
