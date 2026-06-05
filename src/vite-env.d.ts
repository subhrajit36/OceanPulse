/// <reference types="vite/client" />

declare module '*.css';
declare module '*.scss';
declare module '*.svg' {
  import * as React from 'react';
  const content: string;
  export default content;
  export const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
}
