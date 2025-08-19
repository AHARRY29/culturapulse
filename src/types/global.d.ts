// Global type declarations to help resolve module issues

// React declarations
declare module 'react' {
  import * as React from 'react';
  export = React;
}

// Next.js declarations
declare module 'next/link';
declare module 'next/image';
declare module 'next-auth/react';
declare module 'lucide-react';
declare module 'date-fns';
declare module 'date-fns/locale';
