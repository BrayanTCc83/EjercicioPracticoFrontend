import { CardModel, CardStatus } from '../models/card';
import { readMock, writeMock } from '../utils/mocks';
import { normalizeString } from '../utils/normalize';

export interface CardFilterAttributes {
    estado?: CardStatus
    alias?: string
};

class CardRepository {
    async getAllCards(): Promise<CardModel[]> {
        const result = await readMock<CardModel[]>('cards');
        return result;
    }

    async getCardsByAliasAndStatus({ alias, estado }: CardFilterAttributes): Promise<CardModel[]> {
        const cards = await this.getAllCards();

        if(!alias && !estado) {
            return cards;
        }

        const normalizedAlias = alias ? normalizeString(alias) : '';
        const cardFilterByAlias = alias ? cards.filter( card => normalizeString(card.alias).includes(normalizedAlias) ) : cards;
        const cardFilterByStatus = estado ? cardFilterByAlias.filter( card => card.estado === estado ) : cardFilterByAlias;

        return cardFilterByStatus;
    }

    async getCardById(id: string): Promise<CardModel | null> {
        const cards = await this.getAllCards();
        const card = cards.find( card => card.id === id );

        if(!card) {
            return null;
        }
        return card as CardModel;
    }

    async getLastCardId(): Promise<string | null> {
        const cards = await this.getAllCards();
        const lastCard = cards.pop();
        return lastCard?.id?.split?.('t')?.pop?.() ?? null;
    }

    async updateCard(id: string, card: CardModel) {
        const cards = await this.getAllCards();
        const newCards = [
            ...cards
        ] as CardModel[];

        const index = newCards.findIndex( card => card.id === id );
        newCards[index] = card;

        await writeMock<CardModel[]>('cards', newCards);
    }

    async createCard(card: CardModel) {
        const cards = await this.getAllCards();
        const newCards = [
            ...cards
        ] as CardModel[];

        newCards.push(card);

        await writeMock<CardModel[]>('cards', newCards);
    }
};

export default new CardRepository();