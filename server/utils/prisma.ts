import { PrismaClient } from "../generated/prisma"
import { withAccelerate } from '@prisma/extension-accelerate'

/**
 * Creates the export for the PrismaClient to be used throughout the application.
 */
export const prisma = new PrismaClient()
  .$extends(withAccelerate())