// Types React pour CulturaPulse
declare module 'react' {
  export function useState<T>(initialState: T | (() => T)): [T, (value: T | ((prev: T) => T)) => void];
  export function useEffect(effect: () => void | (() => void), deps?: any[]): void;
  export function useTransition(): [boolean, (callback: () => void) => void];
  export function useCallback<T extends (...args: any[]) => any>(callback: T, deps: any[]): T;
  export function useMemo<T>(factory: () => T, deps: any[]): T;
  export function useRef<T>(initialValue: T): { current: T };
  export function useContext<T>(context: any): T;
  export function useReducer<T, A>(reducer: (state: T, action: A) => T, initialState: T): [T, (action: A) => void];
  
  export interface ReactNode {
    [key: string]: any;
  }
  
  export interface ReactElement {
    [key: string]: any;
  }
  
  export interface ComponentProps<T> {
    [key: string]: any;
  }
  
  export interface FC<P = {}> {
    (props: P): ReactElement | null;
  }
  
  export interface Component<P = {}, S = {}> {
    [key: string]: any;
  }
  
  export default React;
}

declare const React: any;
export = React;
export as namespace React;
