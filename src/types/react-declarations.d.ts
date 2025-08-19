// Déclarations React explicites
import * as React from 'react';

// Résolution des problèmes de types JSX
declare global {
  namespace JSX {
    interface ElementChildrenAttribute {
      children: {};
    }
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

// Modules externes
declare module 'react' {
  export = React;
  export as namespace React;
}

declare module 'next-auth/react' {
  export interface Session {
    user: {
      id: string;
      name: string;
      email: string;
      image: string;
    };
    expires: string;
  }
  export function useSession(): { data: Session | null; status: string };
  export function signIn(provider?: string): Promise<void>;
  export function signOut(): Promise<void>;
}

declare module 'lucide-react' {
  export const Heart: React.FC<any>;
  export const MessageCircle: React.FC<any>;
  export const Share2: React.FC<any>;
  export const RefreshCw: React.FC<any>;
  export const Calendar: React.FC<any>;
  export const Sparkles: React.FC<any>;
}

declare module 'next/link' {
  import { LinkProps as NextLinkProps } from 'next/dist/client/link';
  import React from 'react';
  
  type LinkProps = NextLinkProps & {
    children?: React.ReactNode;
    [key: string]: any;
  };
  
  const Link: React.FC<LinkProps>;
  export default Link;
}

declare module 'next/image' {
  import React from 'react';
  
  interface ImageProps {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    layout?: 'fixed' | 'intrinsic' | 'responsive' | 'fill';
    sizes?: string;
    quality?: number;
    priority?: boolean;
    placeholder?: 'blur' | 'empty';
    blurDataURL?: string;
    objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
    objectPosition?: string;
    [key: string]: any;
  }
  
  const Image: React.FC<ImageProps>;
  export default Image;
}
