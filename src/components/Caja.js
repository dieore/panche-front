import React, { useState, useEffect, useRef } from 'react';
import productService from '../services/productService';
import saleService from '../services/saleService';
import tableService from '../services/tableService';
import CheckIcon from '@material-ui/icons/Check';
import {
	Button,
	Link,
	Table,
	TableHead,
	TableBody,
	TableRow,
	TableCell,
	TextField,
	Typography,
	Paper,
	Dialog,
	DialogTitle,
	Slide,
	DialogContent,
	IconButton,
	CircularProgress,
	DialogActions
} from '@material-ui/core';
import DeleteIcon from '@material-ui/icons/Delete';
import { useNotify, Title } from 'react-admin';
import Autocomplete from '@material-ui/lab/Autocomplete';
import stockControl from './stockControl';
import ArrowForwardIcon from '@material-ui/icons/ArrowForward';
import { useHistory } from 'react-router';
import fiadoService from '../services/fiadoService';
import promoService from '../services/promoService';
import FacturaGenerator from './FacturaGenerator';

const styles = {
	form: {
		display: "flex",
		flexDirection: "column",
		marginTop: 75
	},
	formSecondary: {
		display: "flex",
		flexDirection: "column",
		marginTop: 120
	},
	field: {
		width: 300,
		margin: 10
	},
	totalRow: {
		borderTop: "2px solid black",
		position: "fixed",
		bottom: 20,
		width: "100%"
	},
	highlight: {
		fontWeight: "bold"
	},
	total: {
		fontWeight: "bold",
		marginRight: 20
	},
	button: {
		marginTop: 10,
		position: "fixed",
		bottom: 10,
		right: 0
	},
	title: {
		margin: 10,
		fontWeight: "bold"
	},
	dialogContent: {
		display: "flex",
		flexDirection: "column",
		alignItems: "center",
		justifyContent: "center",
		paddingBottom: 40
	},
	tableCircle: {
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		borderRadius: "100%",
		border: "2px solid #7D5A50",
		width: 65,
		height: 60,
		margin: 5,
		padding: 4,
		textDecoration: "none",
		cursor: "pointer",
		fontWeight: "bold",
		color: "#7D5A50"
	},
	tableCircleContainer: {
		display: "flex",
		position: "fixed",
		bottom: 15
	}
};

const Transition = React.forwardRef(function Transition(props, ref) {
	return <Slide direction="up" ref={ref} {...props} />;
});

export default function Caja({ title, primaryRegister, tableId, isTableOpen }) {
	const [products, setProducts] = useState([]);
	const [listOfProducts, setListOfProducts] = useState([]);
	const [total, setTotal] = useState(0);
	const [autoCompleteKey, setAutoCompleteKey] = useState(false);
	const [modal, setModal] = useState({ state: false, data: {}, type: "" });
	const [selectedProduct, setSelectedProduct] = useState({});
	const [quantityValue, setQuantityValue] = useState("");
	const [arrow, setArrow] = useState(false);
	const [loader, setLoader] = useState(false);
	const [fiado, setFiado] = useState({
		modal: false,
		state: false,
		client: ""
	});
	const [tables, setTables] = useState([]);
	const notify = useNotify();
	const history = useHistory();

	useEffect(() => {
		if (!primaryRegister) {
			getTableAndTotal();
		} else {
			getProducts();
			getTables();
		}
	}, []);

	const getTables = async () => {
		const tables = await tableService.findAll({ where: { estado: "Abierta" } });
		setTables(tables.data);
	};

	const getProducts = async () => {
		const products = await productService.findAll();
		const promos = await promoService.findAll();

		setProducts([...products.data, ...promos.data]);
	};

	const getTableAndTotal = async () => {
		const table = await tableService.findById(tableId);

		if (table.data.productos) {
			setListOfProducts(table.data.productos ? table.data.productos : []);
			filterProducts(table.data.productos);

			let totalTable = 0;

			for (let product of table.data.productos) {
				if (product.promo) {
					totalTable = totalTable + (product.total * product.cantidad);
				} else {
					totalTable = totalTable + (product.precio * product.cantidad);
				}
			}
			setTotal(totalTable);
		} else {
			getProducts();
		}
	};

	const filterProducts = async (selectedProducts) => {
		const p = await productService.findAll();
		const promos = await promoService.findAll();

		let products = [...p.data, ...promos.data];

		for (let i = 0; i < products.length; i++) {
			const p = products[i];

			for (let y = 0; y < selectedProducts.length; y++) {
				const sp = selectedProducts[y];

				if (p.id === sp.id) {
					products.splice(i--, 1)
				}
			}
		}
		setProducts(products)
	};

	const onChangeQuantity = (e) => {
		const { value } = e.target;
		setQuantityValue(value);
		const found = listOfProducts.find(product => product.id === selectedProduct.id);
		found.cantidad = Number(value);
		setSelectedProduct(found);
	};

	const onChangeClient = (e) => {
		const { value } = e.target;
		setFiado({
			...fiado,
			client: value
		});
	};

	const handleListOfProducts = async (e, p) => {
		if (JSON.parse(localStorage.getItem("register"))) {
			if (primaryRegister) {
				if (p === null) {
					return;
				} else {
					listOfProducts.push(p);
					setSelectedProduct(p);
					setModal({ state: true, data: p, type: p?.tipo });
				}
			} else {
				if (isTableOpen) {
					listOfProducts.push(p);
					setSelectedProduct(p);
					setModal({ state: true, data: p, type: p?.tipo });
				} else {
					setAutoCompleteKey(!autoCompleteKey);
					notify("Debes abrir la mesa para comenzar a operar");
				}
			}
		} else {
			setAutoCompleteKey(!autoCompleteKey);
			notify("Para comenzar a operar, abra la caja");
			setArrow(true);
			setTimeout(() => {
				setArrow(false);
			}, 6000);
		}
	};

	const confirmSale = async () => {
		if (listOfProducts.length < 1) {
			if (isTableOpen) {
				setLoader(true);
				await tableService.patch(tableId, { estado: "Cerrada", productos: [] });
				setLoader(false);
				history.push("/mesas");
			}
			return;
		} else {
			setLoader(true);
			if (!primaryRegister) {
				const updatedTable = await tableService.patch(tableId, { estado: "Cerrada", productos: [] });
				history.push("/mesas");
			}

			if (fiado.state) {
				const concesion = await fiadoService.create({
					total,
					productos: listOfProducts,
					concesion: new Date(),
					pago: false,
					liquido: new Date(),
					cliente: fiado.client
				})

				if (concesion.status === 200) {
					let products = [...listOfProducts];
					let newListToStockControl = [];

					for (let p of products) {
						if (p.promo) {
							for (let product of p.productos) {
								product.cantidad = product.cantidad * p.cantidad;
								newListToStockControl.push(product);
							}
						} else {
							newListToStockControl.push(p)
						}
					}

					await stockControl(newListToStockControl);
					notify("Venta fiada");
					setListOfProducts([]);
					setTotal(0);
					getProducts();
					setFiado({
						state: false,
						modal: false,
						client: ""
					});
				}
			} else {
				const newSale = { fecha: new Date(), productos: listOfProducts, total: total };
				const sale = await saleService.create(newSale);

				let products = [...listOfProducts];
				let newListToStockControl = [];

				for (let p of products) {
					if (p.promo) {
						for (let product of p.productos) {
							product.cantidad = product.cantidad * p.cantidad;
							newListToStockControl.push(product);
						}
					} else {
						newListToStockControl.push(p)
					}
				}

				if (sale.status === 200) {
					await stockControl(newListToStockControl);
					notify("Venta confirmada");
					setListOfProducts([]);
					setTotal(0);
					getProducts();
				}
			}
			setLoader(false);
		}
	};

	const removeProduct = async (p, isRemovedWithOnClose) => {
		listOfProducts.forEach((product, idx) => {
			if (p.id === product.id) {
				listOfProducts.splice(idx, 1);
			}
		})

		if (!primaryRegister) await tableService.patch(tableId, { productos: listOfProducts });
		if (isRemovedWithOnClose) {
			return;
		} else {
			products.push(p);

			if (p.promo) {
				setTotal(total - (p.total * p.cantidad));
			} else {
				setTotal(total - (p.precio * p.cantidad));
			}

			notify("Producto removido");
		}
	};

	const onCloseModal = async () => {
		if (quantityValue === "") {
			setModal({ state: false, data: {}, type: "" })
			removeProduct(selectedProduct, true);
			setQuantityValue("");
			setAutoCompleteKey(!autoCompleteKey);
		} else {
			setModal({ state: false, data: {}, type: "" })
			setQuantityValue("");
			setAutoCompleteKey(!autoCompleteKey);

			if (selectedProduct.promo) {
				setTotal(total + (selectedProduct.total * selectedProduct.cantidad));
			} else {
				setTotal(total + (selectedProduct.precio * selectedProduct.cantidad));
			}

			products.forEach((p, idx) => {
				if (p.id === selectedProduct.id) {
					products.splice(idx, 1);
				}
			})
			if (!primaryRegister) {
				await tableService.patch(tableId, { productos: listOfProducts });
			}
		}
	};

	return (
		<>
			<Title title={title} />
			<Autocomplete
				key={autoCompleteKey}
				style={{
					position: "fixed",
					top: primaryRegister ? 80 : 130,
					right: 20,
					left: 242,
					zIndex: 1
				}}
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
				renderInput={(params) => <TextField {...params} label="Seleccionar producto" variant="outlined" style={{ background: "#f5f5f5" }} />}
			/>
			<div style={primaryRegister ? styles.form : styles.formSecondary} >
				{
					listOfProducts.length ? (
						<Table component={Paper} size="small">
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
										<TableRow key={p.id}>
											<TableCell>
												<IconButton onClick={() => removeProduct(p)} size="small" style={{ color: "red" }}>
													<DeleteIcon />
												</IconButton>
											</TableCell>
											<TableCell>{p.nombre}</TableCell>
											<TableCell>$ {p.precio ? p.precio : p.total}</TableCell>
											<TableCell>{p.cantidad} {p.tipo === "Kilo" ? "kg" : "u"} </TableCell>
											<TableCell>$ {p.precio ? p.precio * p.cantidad : p.total * p.cantidad}</TableCell>
										</TableRow>
									))
								}
							</TableBody>
						</Table>
					) : (
						<div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginTop: 50 }}>
							<h1 style={{ letterSpacing: 5, display: "flex", justifyContent: "center", alignItems: "center", padding: 20, color: "#f0f0f0", fontSize: 70, fontFamily: "MonteCarlo" }} variant="button">
								Lo Más Pancho
							</h1>
						</div>
					)
				}
			</div>
			<div style={{
				display: "flex",
				position: "fixed",
				bottom: 120,
				right: 20,
				padding: 20,
				color: "white",
				background: "#362222"
			}}>
				<Typography style={styles.total}>TOTAL</Typography>
				<Typography style={styles.highlight}>${total}</Typography>
			</div>
			{
				!loader && (
					<Button
						style={{
							display: "flex",
							position: "fixed",
							bottom: 50,
							right: 20,
							padding: 10,
							width: 132,
							color: "#362222",
							background: "#f5f5f5",
							border: "1px solid #362222",
						}}
						onClick={() => confirmSale()}
					>
						{!fiado.state && primaryRegister ? "Cobrar" : !fiado.state && !primaryRegister ? "Cerrar Mesa" : "Guardar"}
					</Button>
				)
			}
			<div style={styles.tableCircleContainer}>
				{
					tables.map(t => (
						<Link color="white" variant="button" href={`/#/mesas/${t.id}/show`} style={styles.tableCircle}>
							{t.nombre}
						</Link>
					))
				}
			</div>
			<Dialog
				open={modal.state}
				onClose={() => onCloseModal()}
				TransitionComponent={Transition}
				keepMounted
			>
				<DialogContent style={styles.dialogContent}>
					<DialogTitle>{`SELECCIONE CANTIDAD (${modal.type.toUpperCase()})`}</DialogTitle>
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
			{arrow && <ArrowForwardIcon style={{ color: "red", fontSize: 60, position: "fixed", zIndex: 2, right: 200, top: 3 }} />}
			{loader && (
				<CircularProgress style={{
					position: "fixed",
					bottom: 50,
					right: 65,
				}} color="primary" />
			)}
			<Button style={{
				position: "fixed",
				bottom: 0,
				right: 15
			}}
				onClick={() => {
					if (fiado.state) {
						setFiado({ modal: false, state: false, client: "" })
					} else {
						setFiado({ modal: true, state: true, client: "" })
					}
				}}
			>
				{/* <CheckIcon style={{ color: fiado.state ? "red" : "green" }} /> */}
				<Typography variant="button" style={{ fontSize: 12, color: fiado.state ? "red" : "green" }}>{fiado.state ? "Es fiado" : "No es fiado"}</Typography>
			</Button>
			{/* <FacturaGenerator
				styles={{
					position: "fixed",
					bottom: 1,
					right: 110
				}}
			/> */}
			<Dialog
				open={fiado.modal}
				TransitionComponent={Transition}
				keepMounted
			>
				<DialogContent style={styles.dialogContent}>
					<DialogTitle>{`NOMBRE DEL CLIENTE`}</DialogTitle>
					<TextField
						inputRef={input => input && input.focus()}
						onChange={onChangeClient}
						value={fiado.client}
						onKeyDown={(e) => {
							if (e.key === "Escape") setFiado({ modal: false, state: false, client: "" });
							// if (e.key === "Enter") setFiado({ ...fiado, modal: false });
						}}
					/>
					<br /><br />
					<DialogActions>
						<Button
							variant="outlined"
							color="primary"
							onClick={() => {
								setFiado({ modal: false, state: false, client: "" })
							}}
						>
							Cancelar
						</Button>
						<Button
							variant="contained"
							color="primary"
							onClick={() => {
								setFiado({ ...fiado, modal: false });
							}}
						>
							Aceptar
						</Button>
					</DialogActions>
				</DialogContent>
			</Dialog>
		</>
	)
};

