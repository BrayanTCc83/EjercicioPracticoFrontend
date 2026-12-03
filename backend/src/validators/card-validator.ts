import type { Request, Response, NextFunction } from "express";
import type { CardStatus, CreateCardModel, UpdateCardModel } from "../models/card.js";

const VALID_STATUSES: CardStatus[] = [
    "ACTIVA",
    "BLOQUEADA"
];

const isValidStatus = (value: unknown): value is CardStatus => {
    return typeof value === "string" &&
        VALID_STATUSES.includes(value as CardStatus);
};

export const validateCardFilters = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const { alias, estado } = req.query;

    if (alias !== undefined && typeof alias !== "string") {
        res.status(400).json({
            message: "El alias debe ser una cadena de texto"
        });
        return;
    }

    if (estado !== undefined && !isValidStatus(estado) && estado.length) {
        res.status(400).json({
            message: "El estado debe ser ACTIVA o BLOQUEADA"
        });
        return;
    }

    next();
};

export const validateUpdateCardAlias = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const body = req.body as UpdateCardModel;

    if (
        !body ||
        typeof body !== "object" ||
        typeof body.alias !== "string" ||
        !body.alias.trim()
    ) {
        res.status(400).json({
            message: "Debes proporcionar un alias válido"
        });
        return;
    }

    next();
};

export const validateCreateCard = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const body = req.body as CreateCardModel;

    if (!body || typeof body !== "object") {
        res.status(400).json({
            message: "Datos de tarjeta inválidos"
        });
        return;
    }

    const { alias, ultimos4, estado, saldo } = body;

    if (typeof alias !== "string" || !alias.trim()) {
        res.status(400).json({
            message: "El alias es obligatorio"
        });
        return;
    }

    if (
        typeof ultimos4 !== "string" ||
        !/^\d{4}$/.test(ultimos4)
    ) {
        res.status(400).json({
            message: "Los últimos cuatro dígitos deben ser numéricos"
        });
        return;
    }

    if (estado !== undefined && !isValidStatus(estado)) {
        res.status(400).json({
            message: "El estado debe ser ACTIVA o BLOQUEADA"
        });
        return;
    }

    if (
        saldo !== undefined &&
        (typeof saldo !== "number" || !Number.isFinite(saldo) || saldo < 0)
    ) {
        res.status(400).json({
            message: "El saldo debe ser un número mayor o igual a cero"
        });
        return;
    }

    next();
};