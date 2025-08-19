import { PrismaClient } from '@prisma/client';

// Étendre PrismaClient pour accéder aux modèles avec la première lettre en majuscule
type PrismaClientWithModels = PrismaClient & {
  Event: any;
  SavedEvent: any;
};

let prisma: PrismaClientWithModels;

declare global {
  var prisma: PrismaClientWithModels | undefined;
}

if (process.env.NODE_ENV === 'production') {
  prisma = new PrismaClient() as PrismaClientWithModels;
} else {
  // Eviter de créer plusieurs instances en développement
  if (!global.prisma) {
    global.prisma = new PrismaClient() as PrismaClientWithModels;
  }
  prisma = global.prisma;
}

export default prisma;
