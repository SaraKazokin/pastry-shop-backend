import express from 'express';
import {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} from '../controllers/product.controller.js';

import { authenticate, authorize } from '../middlewares/auth.middleware.js';
import validate from '../middlewares/validation.middleware.js';
import { createProductSchema, updateProductSchema } from '../schemas/product.schema.js';

const router = express.Router();

router.route('/')
    .get(getProducts)
    .post(authenticate, authorize('admin'), validate(createProductSchema), createProduct);

router.route('/:id')
    .get(getProductById)
    .put(authenticate, authorize('admin'), validate(updateProductSchema), updateProduct)
    .delete(authenticate, authorize('admin'), deleteProduct);

export default router;