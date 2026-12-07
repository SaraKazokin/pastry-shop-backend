import express from 'express';
import {
    getOrders,
    getOrderById,
    createOrder,
    updateOrder,
    deleteOrder
} from '../controllers/order.controller.js';

import { authenticate, authorize } from '../middlewares/auth.middleware.js';
import validate from '../middlewares/validation.middleware.js';
import { createOrderSchema, updateOrderSchema } from '../schemas/order.schema.js';

const router = express.Router();

router.use(authenticate);

router.route('/')
    .get(authorize('admin'), getOrders)
    .post(validate(createOrderSchema), createOrder);

router.route('/:id')
    .get(getOrderById)
    .put(validate(updateOrderSchema), updateOrder)
    .delete(authorize('admin'), deleteOrder);

export default router;