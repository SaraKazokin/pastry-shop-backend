import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import app from '../../app.js';
import { env } from '../../config/env.js';
import Review from '../../models/review.model.js';

vi.mock('../../models/review.model.js', () => ({
    default: {
        find: vi.fn()
    }
}));

describe('Reviews API Integration Tests', () => {
    const validToken = jwt.sign(
        { id: '507f1f77bcf86cd799439011', role: 'customer' },
        env.jwtSecret,
        { expiresIn: '1h' }
    );

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('GET /api/reviews should return 200 and list of reviews (public route)', async () => {
        const mockReviews = [{ _id: '1', rating: 5, comment: 'Great product!' }];
        Review.find.mockReturnValue({
            populate: vi.fn().mockReturnValue({
                populate: vi.fn().mockResolvedValue(mockReviews)
            })
        });

        const res = await request(app).get('/api/reviews');

        expect(res.status).toBe(200);
        expect(res.body).toEqual(mockReviews);
    });

    it('POST /api/reviews should return 401 when no token is provided', async () => {
        const res = await request(app)
            .post('/api/reviews')
            .send({
                productId: '507f1f77bcf86cd799439011',
                rating: 5,
                comment: 'Great product!'
            });

        expect(res.status).toBe(401);
    });

    it('POST /api/reviews should return 401 when token is malformed/invalid', async () => {
        const res = await request(app)
            .post('/api/reviews')
            .set('Authorization', 'Bearer invalidtoken')
            .send({
                productId: '507f1f77bcf86cd799439011',
                rating: 5
            });

        expect(res.status).toBe(401);
    });

    it('POST /api/reviews should return 400 when payload fails Joi validation', async () => {
        const res = await request(app)
            .post('/api/reviews')
            .set('Authorization', `Bearer ${validToken}`)
            .send({
                productId: 'invalidProductId',
                rating: 6
            });

        expect(res.status).toBe(400);
    });

    it('POST /api/reviews should return 400 if client tries to send userId directly', async () => {
        const res = await request(app)
            .post('/api/reviews')
            .set('Authorization', `Bearer ${validToken}`)
            .send({
                userId: '507f1f77bcf86cd799439011',
                productId: '507f1f77bcf86cd799439011',
                rating: 4
            });

        expect(res.status).toBe(400);
    });
});