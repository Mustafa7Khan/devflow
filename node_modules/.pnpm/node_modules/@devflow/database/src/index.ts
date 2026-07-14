import { PrismaClient } from '@prisma/client';

export * from '@prisma/client';

// Global prisma client initialization to avoid hot-reloading exhaustion in dev
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;