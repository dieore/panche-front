import React, { useState, useEffect, useRef } from 'react';
import productService from '../../services/productService';
import {
    Button,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    TextField,
    Paper,
    Dialog,
    DialogTitle,
    Slide,
    DialogContent,
    IconButton,
} from '@material-ui/core';
import DeleteIcon from '@material-ui/icons/Delete';
import { useNotify, Title } from 'react-admin';
import Autocomplete from '@material-ui/lab/Autocomplete';
import promoService from '../../services/promoService';

const styles = {
    totalRow: {
        borderTop: "2px solid black",
        position: "fixed",
        bottom: 20,
        width: "100%"
    },
    highlight: {
        fontWeight: "bold"
    },
    finalRow: {
        borderTop: "2px solid black"
    },
    bold: {
        fontWeight: "bold"
    },
    dialogContent: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 40
    }
};

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

export default function Create({ history }) {
    const [products, setProducts] = useState([]);
    const [listOfProducts, setListOfProducts] = useState([]);
    const [autoCompleteKey, setAutoCompleteKey] = useState(false);
    const [modal, setModal] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState({});
    const [quantityValue, setQuantityValue] = useState("");
    const total = useRef(0);
    const [promo, setPromo] = useState({
        total: null,
        name: ""
    });
    const notify = useNotify();

    useEffect(() => {
        getProducts();
    }, []);

    const getProducts = async () => {
        const products = await productService.findAll()
        setProducts(products.data);
    };

    const onChangeQuantity = (e) => {
        const { value } = e.target;
        setQuantityValue(value);
        const found = listOfProducts.find(product => product.id === selectedProduct.id);
        found.cantidad = value;
        setSelectedProduct(found);
    };

    const handleListOfProducts = async (e, p) => {
        if (p === null) {
            return;
        } else {
            listOfProducts.push(p);
            setSelectedProduct(p);
            setModal(true);
        }
    };

    const onCloseModal = async () => {
        if (quantityValue === "") {
            setModal(false)
            setQuantityValue("");
            setAutoCompleteKey(!autoCompleteKey);

            listOfProducts.forEach((p, idx) => {
                if (p.id === selectedProduct.id) {
                    listOfProducts.splice(idx, 1);
                }
            })
            getTotal();
        } else {
            setModal(false);
            setQuantityValue("");
            setAutoCompleteKey(!autoCompleteKey);

            products.forEach((p, idx) => {
                if (p.id === selectedProduct.id) {
                    products.splice(idx, 1);
                }
            })
            getTotal();
        }
    };

    const removeProduct = (p) => {
        const newList = [...listOfProducts]

        newList.forEach((product, idx) => {
            if (p.id === product.id) {
                newList.splice(idx, 1);
                total.current = total.current - (p.precio * p.cantidad);
            }
        })
        products.push(p);
        setListOfProducts(newList);
    };

    const getTotal = () => {
        let money = 0;

        listOfProducts.forEach(p => {
            money = money + (p.precio * p.cantidad);
        })
        total.current = money;
    };

    return (
        <>
            <Title title="Crear promoción" />
            <TextField
                style={{ background: "#f5f5f5" }}
                name="name"
                variant="outlined"
                label="Nombre de la promoción"
                value={promo.name}
                InputLabelProps={{
                    shrink: true,
                }}
                onChange={(e) => setPromo({...promo, [e.target.name]: e.target.value })}
            />
            <br />
            <Autocomplete
                key={autoCompleteKey}
                clearOnEscape={true}
                clearText="Borrar"
                onChange={(e, product) => handleListOfProducts(e, product)}
                options={products}
                getOptionLabel={(product) => {
                    if (product.descripcion) {
                        return product.nombre + " " + product.descripcion
                    } else {
                        return product.nombre
                    }
                }}
                renderInput={(params) => <TextField {...params} label="Agregar producto" variant="outlined" style={{ background: "#f5f5f5" }} />}
            />
            <Table component={Paper} size="small" style={{ marginTop: 10 }}>
                <TableHead>
                    <TableRow>
                        <TableCell style={styles.highlight}></TableCell>
                        <TableCell style={styles.highlight}>Producto</TableCell>
                        <TableCell style={styles.highlight}>Precio</TableCell>
                        <TableCell style={styles.highlight}>Cantidad</TableCell>
                        <TableCell style={styles.highlight}>Precio cantidad</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {
                        listOfProducts.map(p => (
                            <TableRow key={p?.id}>
                                <TableCell>
                                    <IconButton onClick={() => removeProduct(p)} size="small" style={{ color: "red" }}>
                                        <DeleteIcon />
                                    </IconButton>
                                </TableCell>
                                <TableCell>{p?.nombre}</TableCell>
                                <TableCell>$ {p?.precio}</TableCell>
                                <TableCell>{p?.cantidad} {p?.tipo === "Kilo" ? "kg" : "u"} </TableCell>
                                {p?.cantidad ? (
                                    <TableCell>$ {null ? "..." : p.precio * p.cantidad}</TableCell>
                                ) : null}
                            </TableRow>
                        ))
                    }
                    <TableRow>
                        <TableCell></TableCell>
                        <TableCell></TableCell>
                        <TableCell></TableCell>
                        <TableCell style={styles.bold}>TOTAL</TableCell>
                        <TableCell style={styles.bold}>$ {total.current}</TableCell>
                    </TableRow>
                    <TableRow style={styles.finalRow}>
                        <TableCell></TableCell>
                        <TableCell></TableCell>
                        <TableCell></TableCell>
                        <TableCell style={{ ...styles.bold, color: "red" }}>PRECIO PROMOCIONAL FINAL</TableCell>
                        <TableCell style={styles.bold}>
                            <TextField name="total" type="number" value={promo.total} onChange={(e) => setPromo({...promo, [e.target.name]: e.target.value })} />
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
            <br /><br />
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={async () => {
                        console.log(listOfProducts.length, promo)
                        if (!promo.total || !promo.name || !listOfProducts.length) {
                            notify("Campos incompletos");
                        } else {
                            const createPromo = await promoService.create({ total: promo.total, nombre: promo.name, productos: listOfProducts, alta: new Date() });
                            if (createPromo.status === 200) {
                                history.push("/promociones");
                                notify("Promoción creada");
                            }
                        }
                    }}
                >
                    Crear promoción
                </Button>
            </div>
            <Dialog
                open={modal}
                onClose={() => onCloseModal()}
                TransitionComponent={Transition}
                keepMounted
            >
                <DialogContent style={styles.dialogContent}>
                    <DialogTitle>SELECCIONE CANTIDAD</DialogTitle>
                    <TextField
                        inputRef={input => input && input.focus()}
                        onChange={onChangeQuantity}
                        type="number"
                        value={quantityValue}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") onCloseModal();
                        }}
                    />
                </DialogContent>
            </Dialog>
        </>
    )
};

