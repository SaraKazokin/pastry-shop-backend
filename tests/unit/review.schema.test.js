import { describe, it, expect } from 'vitest';
import { createReviewSchema } from '../../schemas/review.schema.js';

describe('createReviewSchema', () => {
    const validProductId = '507f1f77bcf86cd799439011';

    it('should pass with valid review data', () => {
        const { error } = createReviewSchema.validate({
            productId: validProductId,
            rating: 5,
            comment: 'Great product!'
        });
        expect(error).toBeUndefined();
    });

    it('should fail if rating is out of range (below 1 or above 5)', () => {
        const tooLow = createReviewSchema.validate({ productId: validProductId, rating: 0 });
        const tooHigh = createReviewSchema.validate({ productId: validProductId, rating: 6 });

        expect(tooLow.error).toBeDefined();
        expect(tooHigh.error).toBeDefined();
    });

    it('should fail if productId is not a valid 24-character hex', () => {
        const { error } = createReviewSchema.validate({
            productId: 'invalidProductId',
            rating: 4
        });
        expect(error).toBeDefined();
    });

    it('should fail if client tries to send userId directly', () => {
        const { error } = createReviewSchema.validate({
            userId: validProductId,
            productId: validProductId,
            rating: 4
        });
        expect(error).toBeDefined();
    });
});