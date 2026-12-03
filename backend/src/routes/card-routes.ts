import express from 'express';
import cardController from '../controllers/card-controller';

import { validateCardFilters, validateCreateCard, validateUpdateCardAlias } from '../validators/card-validator';

const cardRouter = express.Router();

cardRouter.get("/", cardController.getAllCards);
cardRouter.get("/search", validateCardFilters, cardController.getCardByAliasAndStatus);
cardRouter.get("/:id", cardController.getCardById);
cardRouter.post("/", validateCreateCard, cardController.createCard);
cardRouter.patch("/:id/alias", validateUpdateCardAlias, cardController.updateCardAlias);

export default cardRouter;