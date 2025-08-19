import { createHash } from 'crypto';

/**
 * Génère un hash SHA-256 à partir d'une chaîne
 * @param input La chaîne à hacher
 * @returns Le hash hexadécimal
 */
export const generateHash = (input: string): string => {
  return createHash('sha256')
    .update(input)
    .digest('hex');
};

/**
 * Génère un hash de prompt pour le système de cache
 * @param userId ID de l'utilisateur
 * @param preferences Préférences utilisateur (genres musicaux, artistes préférés, etc.)
 * @returns Hash hexadécimal du prompt
 */
export const generatePromptHash = (
  userId: string, 
  preferences: Record<string, any>
): string => {
  // Ajouter la date du jour pour le rafraîchissement quotidien
  const today = new Date().toISOString().split('T')[0]; // Format YYYY-MM-DD
  
  // Créer une chaîne unique à partir des préférences utilisateur
  const preferencesStr = JSON.stringify({
    ...preferences,
    date: today,
    userId
  });
  
  return generateHash(preferencesStr);
};
