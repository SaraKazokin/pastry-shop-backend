import express from "express";
import {
  getInventory,
  getInventoryItemById,
  createInventoryItem,
  updateInventoryItem,
  deleteInventoryItem
} from "../controllers/inventory.controller.js";

import { authenticate, authorize } from '../middlewares/auth.middleware.js';
import validate from '../middlewares/validation.middleware.js';
import { createInventorySchema, updateInventorySchema } from '../schemas/inventory.schema.js';

const router = express.Router();

router.use(authenticate);

router.route('/')
    .get(authorize('admin'), getInventory)
    .post(validate(createInventorySchema), createInventoryItem);

router.route('/:id')
    .get(getInventoryItemById)
    .put(authorize('admin'), validate(updateInventorySchema), updateInventoryItem)
    .delete(authorize('admin'), deleteInventoryItem);

export default router;