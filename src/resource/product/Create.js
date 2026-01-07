import { Create, SimpleForm, TextInput, ReferenceInput, SelectInput } from 'react-admin';

export default function CreateProduct(props) {
    return (
        <Create {...props}>
            <SimpleForm>
                <TextInput source='nombre' />
                <TextInput source='precio' />
                <SelectInput source="tipo" label="Tipo de stock" choices={[
                    { id: 'Kilo', name: 'Kilo' },
                    { id: 'Unidad', name: 'Unidad' }
                ]} />
                <TextInput source='stock' defaultValue="0"/>
                {/* <ReferenceInput source="categoriaId" reference="categorias">
                    <SelectInput optionText="nombre" />
                </ReferenceInput> */}
            </SimpleForm>
        </Create>
    )
};