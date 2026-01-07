import { Edit, ReferenceInput, SimpleForm, TextInput, SelectInput } from "react-admin";

export default function EditProduct(props) {
    return (
        <Edit {...props}>
            <SimpleForm>
                <TextInput source="nombre" />
                <TextInput source='precio' />
                <SelectInput source="tipo" label="Tipo de stock" choices={[
                    { id: 'Kilo', name: 'Kilo' },
                    { id: 'Unidad', name: 'Unidad' }
                ]} />
                <TextInput source='stock' defaultValue="0" />
                {/* <ReferenceInput source="categoriaId" reference="categorias">
                    <SelectInput helperText="Indicar categoria a la que pertenece" optionText="nombre" />
                </ReferenceInput> */}
            </SimpleForm>
        </Edit>
    )
}
