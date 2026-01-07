import { Create, SimpleForm, TextInput } from 'react-admin';

export default function CreateCategory(props) {

    return (
        <Create {...props}>
            <SimpleForm>
                <TextInput source='nombre' />
            </SimpleForm>
        </Create>
    )
};