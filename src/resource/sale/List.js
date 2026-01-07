import { List, Datagrid, DateField, EmailField, EditButton, ShowButton, Filter, DeleteButton, BulkDeleteButton } from 'react-admin';
import { useState, useEffect, Fragment } from 'react';

export default function ListSale(props) {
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
                <DateField source='fecha' showTime />
                <ShowButton />
                {
                    isAdmin && <DeleteButton />
                }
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

// const ClientFilter = (props) => (
//     <Filter {...props}>
//         <TextInput label='Buscar venta por fecha' source='nombre' alwaysOn />
//     </Filter>
// );