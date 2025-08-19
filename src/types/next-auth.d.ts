import { DefaultSession, DefaultUser } from "next-auth";
import { JWT as DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  /**
   * On étend l'interface User pour y inclure nos champs personnalisés.
   * DefaultUser contient déjà `id`, `name`, `email`, `image`.
   */
  interface User extends DefaultUser {
    role?: string;
    subscriptionStatus?: string;
    subscriptionTier?: string;
    isBetaTester?: boolean;
    hashedPassword?: string;
  }

  /**
   * On étend l'interface Session pour que `session.user` ait le type
   * de notre User augmenté, qui inclut maintenant tous les champs.
   */
  interface Session {
    user: User;
    strategy?: "jwt" | "database" | undefined;
  }
}

declare module "next-auth/jwt" {
  /**
   * La forme du token JWT.
   * On étend DefaultJWT et on ajoute nos champs personnalisés.
   */
  interface JWT extends DefaultJWT {
    id: string; // Rendre id obligatoire sur notre token
    role?: string;
    subscriptionStatus?: string;
    subscriptionTier?: string;
    isBetaTester?: boolean;
  }
}
