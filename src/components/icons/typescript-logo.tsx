import type { SVGProps } from 'react';

export function TypescriptLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
    >
      <title>TypeScript Logo</title>
      <path fill="#007ACC" d="M0 0h48v48H0z" />
      <path
        fill="#FFF"
        d="M28.3 20.3h-4.6V36h-4.5V20.3h-4.6v-3.8h13.7v3.8zM36.3 27.8c0 3.3-1.4 5.2-4.2 5.2-2.9 0-4.3-1.9-4.3-5.2v-1.4c0-3.3 1.4-5.2 4.3-5.2s4.2 1.9 4.2 5.2v1.4zm-4.2-7.4c-4.2 0-6.8 2.7-6.8 7.4v1.4c0 4.7 2.6 7.4 6.8 7.4s6.8-2.7 6.8-7.4v-1.4c0-4.7-2.6-7.4-6.8-7.4z"
      />
    </svg>
  );
}
