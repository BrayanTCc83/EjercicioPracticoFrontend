import type { CardStatus, CreateCardModel } from "@/models/card";

import { SERVER_API_URL } from "@/config/env";

import axios from "axios";

export interface SearchCardFilters {
    alias?: string
    estado?: CardStatus
}

export type SearchCardKeys = keyof SearchCardFilters;

export const isSearchCardKey = (name: string): name is SearchCardKeys => {
    return ["alias", "estado"].includes(name);
};

class CardService {
    CARDS_ENDPOINT = `${SERVER_API_URL}/cards`;

    async searchCards(filters : SearchCardFilters) {
        return await axios.get(`${this.CARDS_ENDPOINT}/search`,{
            params: filters
        });
    }

    async getCardById(id: string) {
        return await axios.get(`${this.CARDS_ENDPOINT}/${id}`);
    }

    async updateCardAlias(id: string, alias: string) {
        return await axios.patch(`${this.CARDS_ENDPOINT}/${id}/alias`, { alias });
    }

    async createCard(card: CreateCardModel) {
        return await axios.post(this.CARDS_ENDPOINT, card);
    }
};

export default new CardService();