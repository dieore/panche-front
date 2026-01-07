import { useNotify } from "react-admin";
import { useState } from "react"
import { Button, CircularProgress } from "@material-ui/core";
import ProductService from "../services/productService";

const StockGeneratorFacturas = ({ styles }) => {
    const [loader, setLoader] = useState(false);
    const notify = useNotify();

    const updateFacturas = async () => {
        setLoader(true);
        const facturas = await ProductService.findAll({
            where: {
                nombre: "Facturas"
            }
        })
        if (facturas.data[0].stock > 0) {
            ProductService.patch(facturas.data[0].id, { stock: 0 });

            const getFacturasDiaAnterior = await ProductService.findAll({
                where: {
                    nombre: "Facturas día anterior"
                }
            })
            if (getFacturasDiaAnterior.data[0]) {
                const patchFacturas = ProductService.patch(getFacturasDiaAnterior.data[0].id, { stock: getFacturasDiaAnterior.data[0].stock + facturas.data[0].stock });
                notify("Stock de facturas actualizado");
            }
        } else {
            notify("No hay stock de facturas");
        }
        setLoader(false);
    };

    return (
        <div style={styles}>
            {loader ? (
                <CircularProgress color="primary" />
            ) : (
                <Button
                    color="primary"
                    size="small"
                    variant="text"
                    onClick={() => {
                        const yes = window.confirm("¿Desea actualizar el stock de facturas día anterior?");

                        if (yes) {
                            updateFacturas();
                        }
                    }}
                >
                    Actualizar facturas
                </Button>
            )}
        </div>
    )
};

export default StockGeneratorFacturas;