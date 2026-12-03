import Input from "@/common/forms/Input";
import cardService from "@/features/cards/services/card-service";
import { validateAlias } from "@/features/cards/utils/validate-alias";
import type { CardModel } from "@/models/card";
import { useState, type SubmitEventHandler } from "react";
import { type NavigateFunction } from "react-router";

interface UpdateFormProps {
    card: CardModel
    navigate: NavigateFunction
};

const UpdateForm = ({ card, navigate }: UpdateFormProps) => {
    const [ isLoading, setLoading ] = useState<boolean>(false);
    const [ alias, setAlias ] = useState<string>(card.alias);
    const [ error, setError ] = useState<string|null>(null);

    const onSubmit: SubmitEventHandler<HTMLFormElement> = async (event) => {
        event.preventDefault();

        const { error, normalizedAlias } = validateAlias(alias);
        if(error) {
            setError(error);
            return;
        }

        setLoading(true);
        cardService.updateCardAlias(card.id, normalizedAlias)
            .then(() => {
                navigate('/tarjetas');
            })
            .catch(({ data }) => setError(data.message))
            .finally(() => setLoading(false));
    }

    return (
        <form onSubmit={onSubmit}>
            <Input
                disabled
                name="id"
                label="ID"
                value={card.id}
            />
            <Input
                disabled
                name="estado"
                label="Estado"
                value={card.estado}
            />
            <Input
                disabled
                name="saldo"
                label="Saldo"
                value={String(card.saldo)}
            />
            <Input
                disabled={isLoading}
                name="alias"
                label="Alias"
                value={alias}
                onChange={(_,value) => setAlias(value.trim())}
            />
            {
                error ? (
                    <div className="error">
                        {error}
                    </div> 
                ): <></>
            }
            <button type="submit" disabled={isLoading}>
                Actualizar
            </button>
        </form>
    );
};

export default UpdateForm;