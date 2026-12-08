import 'dotenv/config';

const requiredEnvVars = ['MONGO_URI', 'JWT_SECRET'];

for (const key of requiredEnvVars) {
    if (!process.env[key]) {
        throw new Error(`Missing required environment variable: ${key}`);
    }
}

export const env = {
    port: process.env.PORT || 3000,
    mongoUri: requiredEnv('MONGO_URI'),
    jwtSecret: requiredEnv('JWT_SECRET'),
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
    nodeEnv: process.env.NODE_ENV || 'development',
};