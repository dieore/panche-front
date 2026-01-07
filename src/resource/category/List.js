import { List, Datagrid, TextField, EmailField, EditButton, ShowButton, Filter, TextInput } from 'react-admin';

export default function ListCategory(props) {
    return (
        <List {...props} filters={<ClientFilter />}>
            <Datagrid rowClick='edit'>
                <TextField source='nombre' />
                <EditButton />
            </Datagrid>
        </List>
    )
};

const ClientFilter = (props) => (
    <Filter {...props}>
        <TextInput label='Buscar categoria' source='nombre' alwaysOn />
    </Filter>
);