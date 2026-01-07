import React, { useState, useEffect } from 'react';
import { TableContainer, Table, TableHead, TableBody, TableCell, TableRow, Button, Paper, Typography, Dialog, DialogContent } from '@material-ui/core';
import { Link } from 'react-router-dom';
import registerService from '../../services/registerService';
import saleService from '../../services/saleService';
import VisibilityIcon from '@material-ui/icons/Visibility';
import outcomeService from '../../services/outcomeService';
import { useNotify, Title } from 'react-admin';
import ShowSale from '../sale/Show';

const styles = {
   outcome: {
      display: "flex",
      justifyContent: "space-around",
      marginTop: 20,
      marginBottom: 20
   },
   bold: {
      fontWeight: "bold"
   }
};

export default function Show({ id }) {
   const [register, setRegister] = useState({});
   const [salesAndOutcomes, setSalesAndOutcomes] = useState([]);
   const [open, setOpen] = useState({
      sale: false,
      outcome: false
   });
   const [total, setTotal] = useState(0);
   const [saleId, setSaleId] = useState(null);
   const [outcome, setOutcome] = useState(null);

   const getRegister = async () => {
      const register = await registerService.findById(id);
      setRegister(register.data);
      getSales(register.data);
   };

   const getSales = async (r) => {
      const sales = await saleService.findAll({ where: { fecha: { between: [r.apertura, r.cierre] } }, order: ["date ASC"] });
      const outcomes = await outcomeService.findAll({ where: { fecha: { between: [r.apertura, r.cierre] } }, order: ["date ASC"] });

      let salesMoney = 0;
      let outcomeMoney = 0;

      if (sales.data[0]) {
         for (let i = 0; i < sales.data.length; i++) {
            const sale = sales.data[i];

            salesMoney = salesMoney + sale.total;
         }
      }

      if (outcomes.data[0]) {
         for (let i = 0; i < outcomes.data.length; i++) {
            const outcome = outcomes.data[i];

            outcomeMoney = outcomeMoney + outcome.total;
         }
      }
      setSalesAndOutcomes(sales.data.concat(outcomes.data));
      setTotal(salesMoney - outcomeMoney);
   };

   useEffect(() => {
      getRegister();
   }, [])

   return (
      <>
         <Title title="Detalle de caja" />
         {
            register.estado === "Activa" ? (
               <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "80%" }}>
                  <Paper elevation={3}>
                     <Typography style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: 20, background: "#362222", color: "white", fontWeight: "bold" }} variant="button">La caja se encuentra activa</Typography>
                  </Paper>
               </div>
            ) : (
               <>
                  <div style={{display: "flex", flexDirection: "column", alignItems: "flex-end"}}>
                     <Typography variant="button" style={{ fontSize: 11, color: "red" }}>*Egresos.</Typography>
                     <Typography variant="button" style={{ fontSize: 11, color: "blue" }}>*Venta fiada.</Typography>
                  </div>
                  <br />
                  <TableContainer component={Paper}>
                     <Table size="small">
                        <TableHead>
                           <TableRow>
                              <TableCell>Fecha</TableCell>
                              <TableCell>Hora</TableCell>
                              <TableCell>Importe</TableCell>
                              <TableCell></TableCell>
                           </TableRow>
                        </TableHead>
                        <TableBody>
                           {
                              salesAndOutcomes.map(d => (
                                 <TableRow hover>
                                    <TableCell>{new Date(d.fecha).toLocaleDateString()}</TableCell>
                                    <TableCell>{new Date(d.fecha).toLocaleTimeString()}</TableCell>
                                    <TableCell style={{ color: !d.productos ? "red" : d.fiado ? "blue" : "none" }}>${d.total}</TableCell>
                                    <TableCell>
                                       {/* <Link style={{ textDecoration: "none" }} to={`/ventas/${d.id}/show`}> */}
                                       <Button
                                          onClick={() => {
                                             if (d.productos) {
                                                setSaleId(d.id);
                                                setOpen({ ...open, sale: true });
                                             } else {
                                                setOutcome(d);
                                                setOpen({ ...open, outcome: true });
                                             }
                                          }}
                                          size="small"
                                          style={{ color: !d.productos ? "red" : d.fiado ? "blue" : "null" }}
                                       >
                                          <VisibilityIcon fontSize="small" style={{ marginRight: 5, color: !d.productos ? "red" : "null" }} />
                                          MOSTRAR
                                       </Button>
                                       {/* </Link> */}
                                    </TableCell>
                                 </TableRow>
                              ))
                           }
                           <TableRow style={{ borderTop: "2px solid black" }}>
                              <TableCell></TableCell>
                              <TableCell style={{ fontWeight: "bold" }}>TOTAL</TableCell>
                              <TableCell style={{ fontWeight: "bold" }}>${total}</TableCell>
                           </TableRow>
                        </TableBody>
                     </Table>
                  </TableContainer>
               </>
            )
         }
         <Dialog fullWidth scroll="body" maxWidth="md" open={open.sale} onClose={() => setOpen({ ...open, sale: false })}>
            <div style={{ padding: 40 }}>
               <ShowSale id={saleId} isModal={true} />
            </div>
         </Dialog>
         <Dialog fullWidth scroll="body" maxWidth="md" open={open.outcome} onClose={() => setOpen({ ...open, outcome: false })}>
            <div style={styles.outcome}>
               <Typography variant="button">Fecha: <span style={styles.bold}>{new Date(outcome?.fecha).toLocaleDateString()}</span></Typography>
               <Typography variant="button">Hora: <span style={styles.bold}>{new Date(outcome?.fecha).toLocaleTimeString()}</span></Typography>
            </div>
            <Table size="small">
               <TableHead>
                  <TableRow>
                     <TableCell style={styles.bold}>Motivo</TableCell>
                     <TableCell style={styles.bold}>Importe</TableCell>
                  </TableRow>
               </TableHead>
               <TableBody>
                  <TableRow>
                     <TableCell>{outcome?.motivo}</TableCell>
                     <TableCell style={styles.bold}>${outcome?.total}</TableCell>
                  </TableRow>
               </TableBody>
            </Table>
            <br /><br />
         </Dialog>
      </>
   )
}
