import type { CardModel } from "@/models/card";
import cardService from "../services/card-service";
import useCardStore from "../stores/card-store";
import useSearchStore from "../stores/search-store";

export const useSearch = () => {
    const { filters, isLoading, setLoading } = useSearchStore();
    const { setCards } = useCardStore();

    const searchCards = async () => {
        setLoading(true);
        cardService.searchCards(filters)
            .then(({ data }) => {
                setCards(data.data as CardModel[]);
            })
            .catch(({ data }) => {
                alert(data.message);
            })
            .finally(() => setLoading(false));
    }

    return { searchCards, isLoading };
}