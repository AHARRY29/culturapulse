// JSX namespace declarations to fix "JSX element implicitly has type 'any'" errors
import React from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}
