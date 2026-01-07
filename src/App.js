import * as React from "react";

//admin necesary elements to start app
import { Admin, Create, Resource } from 'react-admin';

//config files por API and loopback
import loopbackClient, { authProvider } from 'react-admin-loopback';
import conf from './conf';

//model example
import CategoryList from './resource/category/List';
import CreateCategory from './resource/category/Create';
import EditCategory from './resource/category/Edit';

import ProductList from './resource/product/List';
import CreateProduct from './resource/product/Create';
import EditProduct from './resource/product/Edit';

import CashList from './resource/cash/List';
import ShowCash from './resource/cash/Show';

import SaleList from './resource/sale/List';
import CreateSale from './resource/sale/Create';
import ShowSale from './resource/sale/Show';

import TableList from './resource/table/List';
import ShowTable from './resource/table/Show';
import CreateTable from './resource/table/Create';

import ConcesionList from './resource/concesion/List';

import PromoList from './resource/promo/List';
import ShowPromo from './resource/promo/Show';
import CreatePromo from './resource/promo/Create';

import OutcomeList from './resource/outcome/List';
import CreateOutcome from './resource/outcome/Create';

//cutom routes
import customRoutes from './customRoutes';

//translation
import polyglotI18nProvider from 'ra-i18n-polyglot';
import spanishMessages from '@blackbox-vision/ra-language-spanish';

//login
import MyLoginPage from './MyLogin';

import moment from 'moment';
import MyTheme from "./MyTheme";
import MyMenu from './MyMenu';
import MyLayout from './MyLayout';
import RegisterService from "./services/registerService";
import ProductService from "./services/productService";

const App = () => {
	const messages = { 'es': spanishMessages };
	const i18nProvider = polyglotI18nProvider(locale => messages['es']);
	const [responsive, setResponsive] = React.useState(false);

	// React.useEffect(() => {
	// 	(async () => {
	// 		if (!JSON.parse(localStorage.getItem("register"))) {
	// 			const lastRegister = await RegisterService.findAll({
	// 				order: ["cierre DESC"],
	// 				limit: 1
	// 			})
	// 			if (lastRegister.data[0]) {
	// 				const hoursDiff = moment(new Date()).diff(new Date(lastRegister.data[0].cierre), 'hours');

	// 				if (hoursDiff > 4) {
	// 					const facturas = await ProductService.findAll({
	// 						where: {
	// 							nombre: "Facturas"
	// 						}
	// 					})
	// 					if (facturas.data[0].stock > 0) {
	// 						await ProductService.patch(facturas.data[0].id, { stock: 0 });
	// 						const getFacturasDiaAnterior = await ProductService.findAll({
	// 							where: {
	// 								nombre: "Facturas día anterior"
	// 							}
	// 						})
	// 						if (getFacturasDiaAnterior.data[0]) {
	// 							ProductService.patch(getFacturasDiaAnterior.data[0].id, { stock: getFacturasDiaAnterior.data[0].stock + facturas.data[0].stock });
	// 						}
	// 					}
	// 				};
	// 			}
	// 		}
	// 	})()
	// }, [])

	React.useEffect(() => {
		const width = window.innerWidth;
		if (width < 941) setResponsive(true);
	}, [])

	return (
		<>
			{
				responsive ? (
					<Admin
						dataProvider={loopbackClient(conf.API_URL)}
						authProvider={authProvider(`${conf.API_URL}/Users/login`)}
						customRoutes={customRoutes}
						locale="es" i18nProvider={i18nProvider}
						theme={MyTheme}
						menu={MyMenu}
						loginPage={MyLoginPage}
					>
						{/* <Resource name="categorias" list={CategoryList} create={CreateCategory} edit={EditCategory} /> */}
						<Resource name="productos" list={ProductList} create={CreateProduct} edit={EditProduct} />
						<Resource name="ventas" list={SaleList} create={CreateSale} show={ShowSale} />
						<Resource name="egresos" list={OutcomeList} create={CreateOutcome} />
						<Resource name="cajas" list={CashList} show={ShowCash} />
						<Resource name="mesas" list={TableList} show={ShowTable} create={CreateTable} />
						<Resource name="promociones" list={PromoList} show={ShowPromo} create={CreatePromo} />
						<Resource name="fiados" list={ConcesionList} />
					</Admin>
				) : (
					<Admin
						dataProvider={loopbackClient(conf.API_URL)}
						authProvider={authProvider(`${conf.API_URL}/Users/login`)}
						customRoutes={customRoutes}
						locale="es" i18nProvider={i18nProvider}
						theme={MyTheme}
						layout={MyLayout}
						menu={MyMenu}
						loginPage={MyLoginPage}
					>
						{/* <Resource name="categorias" list={CategoryList} create={CreateCategory} edit={EditCategory} /> */}
						<Resource name="productos" list={ProductList} create={CreateProduct} edit={EditProduct} />
						<Resource name="ventas" list={SaleList} create={CreateSale} show={ShowSale} />
						<Resource name="egresos" list={OutcomeList} create={CreateOutcome} />
						<Resource name="cajas" list={CashList} show={ShowCash} />
						<Resource name="mesas" list={TableList} show={ShowTable} create={CreateTable} />
						<Resource name="promociones" list={PromoList} show={ShowPromo} create={CreatePromo} />
						<Resource name="fiados" list={ConcesionList} />
					</Admin>
				)
			}
		</>
	)
}

export default App;