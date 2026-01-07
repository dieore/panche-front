import { List, Datagrid, TextField, ReferenceArrayField, EditButton, DeleteButton, Filter, TextInput } from 'react-admin';

export default function ListProduct(props) {
    return (
        <List {...props} filters={<ClientFilter />}>
            <Datagrid rowClick='edit'>
                <TextField source='nombre' />
                <TextField source='precio' />
                <TextField source='stock' />
                <ReferenceArrayField reference="productos">
                    <TextField source="id"/>
                </ReferenceArrayField>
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