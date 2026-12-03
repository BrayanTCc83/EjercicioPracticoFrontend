import type { CardModel } from "@/models/card";
import { useEffect, useState } from "react";
import cardService from "../services/card-service";

const useGetCard = (cardId: string) => {
    const [ error, setError ] = useState<string|null>(null);
    const [ isLoading, setLoading ] = useState<boolean>(true);
    const [ card, setCard ] = useState<CardModel|null>();

    const getCardById = async (cardId: string) => {
        cardService.getCardById(cardId)
            .then(({ data }) => setCard(data.data) )
            .catch(({ data }) => setError(data.message))
            .finally(() => setLoading(false));
    }

    useEffect(() => {
        if(!cardId) {
            return;
        }
        getCardById(cardId);
    }, [ cardId ]);

    return { card, isLoading, error };
};

export default useGetCard;