export type CardStatus =
    | "ACTIVA"
    | "BLOQUEADA";

export interface CardModel {
    id: string
    alias: string
    ultimos4: string
    estado: CardStatus
    saldo: number
};

export interface UpdateCardModel {
    alias?: string
    estado?: CardStatus
    saldo?: number
};

export interface CreateCardModel {
    alias: string
    ultimos4: string
    estado?: CardStatus
    saldo?: number
};