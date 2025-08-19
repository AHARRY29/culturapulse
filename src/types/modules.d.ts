// Déclarations pour les modules externes

// Zod
declare module 'zod' {
  export class ZodError extends Error {
    format(): any;
  }
  
  export const z: {
    object: (schema: any) => any;
    string: () => any;
    number: () => any;
    boolean: () => any;
    array: (type: any) => any;
    date: () => any;
    any: () => any;
    coerce: any;
    enum: (values: string[]) => any;
  };
}

// Next.js
declare module 'next/server' {
  export class NextResponse {
    static json(body: any, init?: ResponseInit): Response;
    static redirect(url: string | URL, init?: ResponseInit): Response;
    static rewrite(url: string | URL, init?: ResponseInit): Response;
    static next(init?: ResponseInit): Response;
  }
  
  export type NextRequest = Request & {
    nextUrl: URL;
    cookies: {
      get(name: string): { name: string; value: string } | undefined;
      getAll(): { name: string; value: string }[];
      set(name: string, value: string): void;
      delete(name: string): void;
    };
  };
}

// Next Auth
declare module 'next-auth' {
  export interface Session {
    user?: {
      id?: string;
      name?: string;
      email?: string;
      image?: string;
    };
    expires: string;
  }
  
  export interface User {
    id: string;
    name?: string;
    email?: string;
    image?: string;
  }
  
  export type NextAuthOptions = {
    providers: any[];
    callbacks?: {
      session?: (params: { session: Session; token: any }) => Promise<Session>;
      jwt?: (params: { token: any; user: any }) => Promise<any>;
    };
    secret?: string;
    pages?: {
      signIn?: string;
      signOut?: string;
      error?: string;
      verifyRequest?: string;
      newUser?: string;
    };
    session?: {
      strategy?: 'jwt' | 'database';
      maxAge?: number;
    };
  };
  
  export function getServerSession(options: NextAuthOptions): Promise<Session | null>;
}
