import dotenv from 'dotenv';
dotenv.config();

export const testEnv = {
    env: process.env.ENV,
    baseUrl: process.env.BASE_URL!,
    email: process.env.EMAIL!,
    password: process.env.PASSWORD!,
    city: process.env.CITY!,
};
