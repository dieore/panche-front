import React, { useEffect, useState } from "react";
import { Typography, Toolbar, AppBar, Switch, CircularProgress } from "@material-ui/core";
import FormControlLabel from '@material-ui/core/FormControlLabel';
import registerService from './services/registerService';
import { useNotify } from 'react-admin';
import { Link } from "react-router-dom";

const styles = {
	appBar: {
		height: 55,
		display: "flex",
		justifyContent: "center",
		zIndex: 1
	},
	link: {
		color: "white",
		fontSize: 20,
		textDecoration: "none",
		border: "2px solid white",
		padding: 5,
	},
	toolbar: {
		justifyContent: "space-between",
	},
	img: {
		height: 50,
		width: 50,
		marginRight: 15,
	}
};

const MyAppBar = (props) => {
	// const [checked, setChecked] = useState(JSON.parse(localStorage.getItem("register")));
	const [checked, setChecked] = useState(JSON.parse(false));
	const [loading, setLoading] = useState(false);
	const notify = useNotify();

	const checkRegister = async () => {
		setLoading(true);

		const lastRegister = await registerService.findAll({
			where: {
				estado: "Activa"
			}
		})

		if (lastRegister.data.length) {
			setChecked(true);
			localStorage.setItem("register", true);
		} else {
			setChecked(false);
			localStorage.setItem("register", false);
		}

		setTimeout(() => {
			setLoading(false);
		}, 2000)
	};

	useEffect(() => {
		checkRegister();
	}, [])

	const handleSwitch = async (e, v) => {
		setLoading(true);

		if (v) {
			const open = window.confirm("Desea abrir la caja?");

			if (open) {
				await registerService.create({ apertura: new Date(), cierre: new Date(), estado: "Activa" });
				setChecked(true);
				localStorage.setItem("register", true);
				notify("La caja esta activa");
			} else {
				setTimeout(() => {
					setLoading(false);
				}, 2000);
				return;
			}
		} else {
			const close = window.confirm("Desea cerrar la caja?");

			if (close) {
				const found = await registerService.findAll({ where: { estado: "Activa" } });

				if (found.data[0]) {
					await registerService.patch(found.data[0].id, { cierre: new Date(), estado: "Cerrada" })
					setChecked(false);
					localStorage.setItem("register", false);
					notify("La caja ha sido cerrada");
				}
			} else {
				setTimeout(() => {
					setLoading(false);
				}, 2000);
				return;
			}
		}

		setTimeout(() => {
			setLoading(false);
		}, 2000);
	};

	console.log(loading)

	return (
		<AppBar {...props} color="secondary" style={styles.appBar}>
			<Toolbar style={styles.toolbar}>
				<div className="toolbar-box">
					<Typography variant="h6" id="react-admin-title" />
				</div>
				<div>
					{
						window.location.href === "http://localhost:3000/#/ventas/create" || window.location.href === "http://pana-admin.herokuapp.com/#/ventas/create" || window.location.href === "https://dulcearoma.netlify.app/#/ventas/create" ? (
							loading ? (
								<CircularProgress color="info" />
							) : (
								<FormControlLabel
									label={checked ? 'Cerrar caja' : 'Abrir caja'}
									control={
										<Switch
											onChange={(e, v) => handleSwitch(e, v)}
											checked={checked}
											color="primary"
										/>}
								/>
							)
						) : (
							<Link
								style={{
									color: "white",
									fontSize: 20,
									textDecoration: "none",
									padding: 10,
									background: "#362222",
								}}
								to="/ventas/create"
							>
								CAJA
							</Link>
						)}
				</div>
			</Toolbar>
		</AppBar>
	)
}

export default MyAppBar;
