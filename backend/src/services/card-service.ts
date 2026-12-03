import { CardModel, CreateCardModel, UpdateCardModel } from "../models/card";
import cardRepository, { CardFilterAttributes } from "../repositories/card-repository";

class CardService {
    async getAllCards(): Promise<CardModel[]> {
        return cardRepository.getAllCards();
    }

    async getCardById(id: string): Promise<CardModel | null> {
        return cardRepository.getCardById(id);
    }

    async getCardsByAliasAndStatus(filters: CardFilterAttributes) {
        return cardRepository.getCardsByAliasAndStatus(filters);
    }

    async updateCardAlias(id: string, data: UpdateCardModel): Promise<void> {
        const card = await this.getCardById(id);
        if(!card) {
            throw new Error('La tarjeta no existe.');
        }

        if(data.alias) {
            card.alias = data.alias;
        }

        await cardRepository.updateCard(id, card);
    }

    async createCard(data: CreateCardModel): Promise<CardModel> {
        if(!data.alias) {
            throw new Error('El alias es necesario');
        }

        if(!data.ultimos4) {
            throw new Error('Es necesario especificar la tarjeta');
        }

        const lastId = await cardRepository.getLastCardId();
        if(!lastId) {
            throw new Error('Ocurrió un error con las ids de las tarjetas.');
        }

        const newCard: CardModel = {
            ...data,
            estado: 'BLOQUEADA',
            saldo: 0,
            id: `t${Number(lastId) + 1}`
        };

        await cardRepository.createCard(newCard);
        return newCard;
    }
};

export default new CardService();