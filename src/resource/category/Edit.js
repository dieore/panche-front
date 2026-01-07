import { Edit, SimpleForm, TextInput } from "react-admin";

export default function EditCategory(props) {
    return (
        <Edit {...props}>
            <SimpleForm>
                <TextInput source="nombre" />
            </SimpleForm>
        </Edit>
    )
}
