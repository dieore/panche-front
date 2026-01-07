import { useState, useEffect, Fragment } from 'react';
import { List, Datagrid, TextField, DateField, ShowButton, DeleteButton, BulkDeleteButton } from 'react-admin';

export default function ListCash(props) {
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
        <List {...props} bulkActionButtons={isAdmin ? <PostBulkActionButtons /> : false} sort={{ field: 'apertura', order: 'DESC' }}>
            <Datagrid>
                <TextField source='estado' />
                <DateField source='apertura' showTime />
                <DateField source='cierre' showTime />
                {
                    isAdmin && <ShowButton />
                }
                {
                    isAdmin && <DeleteButton />
                }
            </Datagrid>
        </List>
    )
};

const PostBulkActionButtons = props => (
    <Fragment>
        <BulkDeleteButton {...props} />
    </Fragment>
);