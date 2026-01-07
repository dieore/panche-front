import { Create, SimpleForm, TextInput, useNotify, DateTimeInput } from 'react-admin';
import { useState, useEffect } from 'react';

export default function CreateOutcome(props) {
    const [isShown, setIsShown] = useState(false);
    const notify = useNotify();

    const checkIfRegisterIsOpen = () => {
        if (JSON.parse(localStorage.getItem("register"))) {
            setIsShown(true);
        } else {
            notify("Para registrar un egreso, debe abrir la caja");
        }
    };

    useEffect(() => {
        checkIfRegisterIsOpen();
    }, []);

    return (
        <Create {...props}>
            <SimpleForm>
                <TextInput disabled={isShown ? false : true} type="number" source="total" />
                <TextInput disabled={isShown ? false : true} source='motivo' />
            </SimpleForm>
        </Create>
    )
};