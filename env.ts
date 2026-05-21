import dotenv from 'dotenv';

dotenv.config();

export const testEnv = {
  env: process.env.ENV,
  baseUrl: process.env.BASE_URL!,
  email: process.env.EMAIL!,
  password: process.env.PASSWORD!,
  city: process.env.CITY!,
  firstName: process.env.FIRST_NAME!,
  lastName: process.env.LAST_NAME!,
  phone: process.env.PHONE!,
  zip: process.env.ZIP!,
  cardNumber: process.env.CARD_NUMBER!,
  cardExpiry: process.env.CARD_EXPIRY!,
  cardCvc: process.env.CARD_CVC!,
};
