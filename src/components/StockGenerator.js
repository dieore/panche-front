import { DialogTitle, TextField, Button, Table, TableHead, TableRow, TableCell, TableBody, DialogActions, CircularProgress, Typography } from "@material-ui/core";
import Autocomplete from '@material-ui/lab/Autocomplete';
import { useNotify } from 'react-admin';
import { useEffect, useState } from 'react';
import productService from '../services/productService';
import DeleteIcon from '@material-ui/icons/Delete';

const StockGenerator = () => {
    const [products, setProducts] = useState([]);
    const [autoCompleteKey, setAutoCompleteKey] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState({
        product: null,
        stock: ""
    });
    const [list, setList] = useState([]);
    const [loader, setLoader] = useState(false);
    const notify = useNotify();

    const handleListOfProducts = async (e, product) => {
        products.forEach((p, idx) => {
            if (p.id === product.id) {
                products.splice(idx, 1);
            }
        })

        setSelectedProduct({
            ...selectedProduct,
            product
        });
    };

    const getProducts = async () => {
        const products = await productService.findAll();

        setProducts(products.data);
    };

    const generateStock = async () => {
        setLoader(true);
        for (let l of list) {
            await productService.patch(l.product.id, { stock: l.product.stock + l.stock })
        }
        setTimeout(() => {
            setLoader(false);
            notify("Stock actualizado");
            setList([]);
            setSelectedProduct({
                product: null,
                stock: ""
            })
            window.location.reload();
        }, 2000)
    };

    useEffect(() => {
        getProducts();
    }, [])

    const removeProduct = async (p) => {
        let newList = [...list];
        
        newList.forEach((product, idx) => {
            if (p.id === product.product.id) {
                newList.splice(idx, 1);
            }
        })
        setList(newList);
        products.push(p);
        notify("Producto removido");
    };

    return (
        <>
            {
                !loader && (
                    <>
                        <DialogTitle style={{ textAlign: "center" }}>AÑADIR STOCK</DialogTitle>
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", height: 180 }}>
                            <Autocomplete
                                key={autoCompleteKey}
                                clearOnEscape={true}
                                clearText="Borrar"
                                style={{ width: 300 }}
                                onChange={(e, product) => handleListOfProducts(e, product)}
                                options={products}
                                getOptionLabel={(product) => {
                                    if (product.descripcion) {
                                        return product.nombre + " " + product.descripcion
                                    } else {
                                        return product.nombre
                                    }
                                }}
                                renderInput={(params) => <TextField {...params} label="Seleccionar producto" variant="outlined" style={{ background: "#f5f5f5" }} />}
                            />
                            <TextField label="Ingrese stock" variant="outlined" type="number" style={{ background: "#f5f5f5", width: 300 }} onChange={(e) => setSelectedProduct({ ...selectedProduct, stock: Number(e.target.value) })} value={selectedProduct.stock} />
                            <Button
                                color="primary"
                                size="small"
                                variant="contained"
                                style={{ width: 300 }}
                                onClick={() => {
                                    if (!selectedProduct.product || !selectedProduct.stock) {
                                        return;
                                    }
                                    setList([...list, selectedProduct]);
                                    setAutoCompleteKey(!autoCompleteKey);
                                    setSelectedProduct({
                                        product: null,
                                        stock: ""
                                    })
                                }}
                            >
                                Agregar
                            </Button>
                        </div>
                    </>
                )
            }
            <br />
            {
                list.length && !loader ? (
                    <>
                        <Table>
                            <TableHead style={{ background: "#7D5A50" }}>
                                <TableRow>
                                    <TableCell></TableCell>
                                    <TableCell style={{ fontWeight: "bold", color: "white" }}>Producto</TableCell>
                                    <TableCell style={{ fontWeight: "bold", color: "white" }}>Stock actual</TableCell>
                                    <TableCell style={{ fontWeight: "bold", color: "white" }}>Añadir</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {
                                    list.map(l => (
                                        <TableRow>
                                            <TableCell onClick={() => removeProduct(l.product)}>
                                                <DeleteIcon style={{ color: "red" }} />
                                            </TableCell>
                                            <TableCell>{l.product.nombre}</TableCell>
                                            <TableCell>{l.product.stock}</TableCell>
                                            <TableCell>{l.stock}</TableCell>
                                        </TableRow>
                                    ))
                                }
                            </TableBody>
                        </Table>
                        <br />
                        <br />
                        <DialogActions>
                            <Button variant="contained" color="primary" size="small" onClick={() => generateStock()}>Cargar stock</Button>
                        </DialogActions>
                    </>
                ) : null
            }
            {
                loader && (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", position: "absolute", left: "30%", top: "40%" }}>
                        <Typography variant="button" color="primary" style={{ fontWeight: "bold" }}>Actualizando stock, un momento por favor...</Typography>
                        <br /><br/>
                        <CircularProgress color="primary" />
                    </div>
                )
            }
        </>
    )
};

export default StockGenerator;