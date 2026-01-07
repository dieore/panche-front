import { List, Datagrid, TextField, ReferenceField, EditButton, DeleteButton, Filter, TextInput } from 'react-admin';

export default function ListProduct(props) {
    return (
        <List {...props} filters={<ClientFilter />}>
            <Datagrid rowClick='edit'>
                <TextField source='nombre' />
                <TextField source='precio' />
                <TextField source='stock' />
                {/* <ReferenceField source="categoriaId" reference="categorias">
                    <TextField source="nombre" />
                </ReferenceField> */}
                <EditButton />
                <DeleteButton/>
            </Datagrid>
        </List>
    )
};

const ClientFilter = (props) => (
    <Filter {...props}>
        <TextInput label='Buscar producto' source='nombre' alwaysOn />
    </Filter>
);