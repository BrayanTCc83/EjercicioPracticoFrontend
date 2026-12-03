import { Request, Response } from "express";
import { CardFilterAttributes } from "../repositories/card-repository";
import { CardModel, CreateCardModel, UpdateCardModel } from "../models/card";

import cardService from "../services/card-service";

class CardController {
    async getAllCards(_: Request, res: Response): Promise<void> {
        try {
            const cards: CardModel[] = await cardService.getAllCards();

            res.status(200).json({
                data: cards
            });
        } catch (error) {
            console.error("Error getting cards:", error);

            res.status(500).json({
                message: "Error al obtener las tarjetas"
            });
        }
    }

    async getCardById(req: Request, res: Response): Promise<void> {
        try {
            const id = req.params.id as string;

            const card = await cardService.getCardById(id);

            if (!card) {
                res.status(404).json({
                    message: "Tarjeta no encontrada"
                });
                return;
            }

            res.status(200).json({
                data: card
            });
        } catch (error) {
            console.error("Error getting card:", error);

            res.status(500).json({
                message: "Error al obtener la tarjeta"
            });
        }
    }

    async getCardByAliasAndStatus(req: Request, res: Response): Promise<void> {
        try {
            const filters: CardFilterAttributes = {
                alias: req.query.alias as string | undefined,
                estado: req.query.estado as CardFilterAttributes["estado"]
            };

            const cards = await cardService.getCardsByAliasAndStatus(filters);

            res.status(200).json({
                data: cards
            });
        } catch (error) {
            console.error("Error filtering cards:", error);

            res.status(500).json({
                message: "Error al filtrar las tarjetas"
            });
        }
    }

    async updateCardAlias(req: Request, res: Response): Promise<void> {
        try {
            const id = req.params.id as string;
            const { alias } = req.body as UpdateCardModel;

            const card = await cardService.getCardById(id);

            if (!card) {
                res.status(404).json({
                    message: "Tarjeta no encontrada"
                });
                return;
            }

            await cardService.updateCardAlias(id, { alias });

            res.status(200).json({
                message: "Alias actualizado correctamente"
            });
        } catch (error) {
            console.error("Error updating card alias:", error);

            res.status(500).json({
                message: "Error al actualizar el alias de la tarjeta"
            });
        }
    }

    async createCard(req: Request, res: Response): Promise<void> {
        try {
            const data = req.body as CreateCardModel;

            const card = await cardService.createCard(data);

            res.status(201).json({
                message: "Tarjeta creada correctamente",
                data: card
            });
        } catch (error) {
            console.error("Error creating card:", error);

            res.status(500).json({
                message: "Error al crear la tarjeta"
            });
        }
    }
};

export default new CardController();