import { auth } from "express-oauth2-jwt-bearer";
import * as dotenv from "dotenv";
dotenv.config();  // Add this line to ensure env variables are loaded

/**
 * Instantiates the requireAuth middleware and provides the correct audience, issuer, and sign.
 */
export const requireAuth = auth({
  audience: process.env.AUTH0_AUDIENCE,
  issuerBaseURL: process.env.AUTH0_ISSUER,
  tokenSigningAlg: "RS256",
});