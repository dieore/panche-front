import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { MenuItemLink, getResources } from 'react-admin';
import DefaultIcon from '@material-ui/icons/ViewList';
import { ListItem, Button, MenuItem, Typography, Dialog, DialogContent } from '@material-ui/core';
import Logout from './img/logout.png';
import PersonIcon from '@material-ui/icons/Person';
import StockGenerator from './components/StockGenerator';

const Menu = () => {
   const resources = useSelector(getResources);
   const [isAdmin, setIsAdmin] = useState(false);
   const [modal, setModal] = useState(false);

   const logout = () => {
      let token = localStorage.removeItem("lbtoken");
      window.location.reload();
   };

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
      <div>
         {resources.map(resource => (
            <MenuItemLink
               key={resource.name}
               to={`/${resource.name}`}
               primaryText={
                  (resource.options && resource.options.label) ||
                  resource.name.charAt(0).toUpperCase() + resource.name.slice(1)
               }
               leftIcon={
                  resource.icon ? <resource.icon /> : <DefaultIcon />
               }
            />
         ))}
         <MenuItem
            onClick={() => setModal(true)}
            style={{ color: "grey" }}
         >
            <DefaultIcon />
            <span style={{ marginLeft: 15 }}>Stock</span>
         </MenuItem>
         <ListItem style={{ position: "fixed", bottom: 5 }}>
            {
               isAdmin ? (
                  <div style={{ display: "flex", marginLeft: 5 }}>
                     <PersonIcon style={{ marginRight: 5, color: "green" }} />
                     <Typography variant="button" style={{ color: "green" }}>
                        Administrador
                     </Typography>
                  </div>
               ) : (
                  <div style={{ display: "flex", marginLeft: 5 }}>
                     <PersonIcon style={{ marginRight: 5, color: "green" }} />
                     <Typography variant="button" style={{ color: "green" }}>
                        Empleado
                     </Typography>
                  </div>
               )
            }
         </ListItem>
         <ListItem style={{ position: "fixed", bottom: 30 }}>
            <Button onClick={() => logout()}>
               <img src={Logout} style={{ marginRight: 5 }} />
               Cerrar sesión
            </Button>
         </ListItem>
         <Dialog
            fullWidth
            maxWidth="md"
            open={modal}
            onClose={() => { setModal(false) }}
         >
            <DialogContent style={{ minHeight: 250 }}>
               <StockGenerator />
            </DialogContent>
         </Dialog>
      </div>
   );
};

export default Menu;