import { List, Datagrid, TextField, ReferenceField, EditButton, ShowButton, Filter, TextInput } from 'react-admin';


export default function ListProduct(props) {
    return (
        <List {...props}>
            <Datagrid>
                <TextField source='nombre' />
                <TextField source='estado' />
                <ShowButton />
            </Datagrid>
        </List>
    )
};