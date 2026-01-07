import React, { useState, useEffect } from 'react';
import tableService from '../../services/tableService';
import saleService from '../../services/saleService';
import stockControl from '../../components/stockControl';
import {
   Table,
   TableHead,
   TableBody,
   TableRow,
   TableCell,
   Snackbar,
   Fade,
   Typography,
   Paper,
   FormControlLabel,
   Switch,
   TableContainer
} from '@material-ui/core';
import { useNotify, Title } from 'react-admin';
import Caja from '../../components/Caja';

export default function Show({ id, history }) {
   const [table, setTable] = useState({});
   const [isChecked, setIsChecked] = useState(false);
   const notify = useNotify();

   const getTable = async () => {
      const table = await tableService.findById(id);
      setTable(table.data);
      setIsChecked(table.data.estado === "Abierta" ? true : false);

      if (table.data.estado === "Abierta" && !JSON.parse(localStorage.getItem("register"))) {
         const updated = await tableService.patch(id, { estado: "Cerrada", productos: [] });

         if (updated.status === 200) {
            setIsChecked(false);
            notify("Mesa cerrada automáticamente, no se computó la venta");
            history.push("/mesas");
         }
      }
   };

   useEffect(() => {
      getTable();
   }, [])

   const onChangeChecked = async (e, value) => {
      if (!JSON.parse(localStorage.getItem("register"))) {
         return notify("Para comenzar a operar, debe abrir la caja");
      };

      if (value) {
         const updated = await tableService.patch(id, { estado: "Abierta" });

         if (updated.status === 200) {
            setIsChecked(value);
            getTable();
         } else {
            notify("Error. Por favor, intente nuevamente");
            getTable();
         }
      } else {
         return;
         // const yes = window.confirm("Desea cerrar la mesa?");

         // if (yes) {
         //    const table = await tableService.findById(id);

         //    if (table.data.productos.length) {
         //       if (table.data.estado === "Abierta") {
         //          let totalTable = 0;

         //          for (let product of table.data.productos) {
         //             totalTable = totalTable + (product.precio * product.cantidad);
         //          }

         //          const newSale = { fecha: new Date(), productos: table.data.productos, total: totalTable };
         //          const sale = await saleService.create(newSale);

         //          if (sale.status === 200) {
         //             const stock = await stockControl(table.data.productos);
         //             const updated = await tableService.patch(id, { estado: "Cerrada", productos: [] });

         //             if (updated.status === 204) {
         //                setIsChecked(false);
         //                notify("Venta confirmada, mesa cerrada");
         //                history.push("/mesas");
         //             }
         //          }
         //       }
         //    } else {
         //       return notify("No hay productos agregados a la mesa");

         //    }
         // }
      }
   }

   return (
      <>
         <FormControlLabel
            control={<Switch color="primary" checked={isChecked} onChange={onChangeChecked} />}
            label={table.estado === "Abierta" ? "Mesa abierta" : "Mesa Cerrada"}
            style={{ position: "fixed", zIndex: 1, right: table.estado === "Abierta" ? 10 : null }}
         />
         <Caja title={table.nombre} isTableOpen={table.estado === "Abierta" ? true : false} primaryRegister={false} tableId={id} />
      </>
   )
};