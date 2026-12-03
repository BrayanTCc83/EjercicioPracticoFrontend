import { create } from "zustand";
import type { CardModel } from "@/models/card";

interface CardStore {
    cards: CardModel[]

    setCards: (cards: CardModel[]) => void
    setAddCard: (card: CardModel) => void
    setUpdateCard: (id: string, card: CardModel) => void
}

const useCardStore = create<CardStore>((set) => ({
    cards: [],

    setCards: (cards) => set({ cards }),
    setAddCard: (card) => set( store => ({
        cards: [ ...store.cards, card ]
    })),
    setUpdateCard: (id, card) => set( store => {
        const cards = [...store.cards];

        const index = cards.findIndex( card => card.id === id );
        if(index < 0) {
            return { cards };
        }

        cards[index] = card;
        return { cards };
    }),
}));

export default useCardStore;