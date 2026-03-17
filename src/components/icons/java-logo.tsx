import type { SVGProps } from 'react';

export function JavaLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
    >
      <title>Java Logo</title>
      <g fill="none" fillRule="evenodd">
        <path
          fill="#5382A1"
          d="M34.5,19.2h-6.4v-4.8c0-0.7-0.6-1.3-1.3-1.3h-4.8c-0.7,0-1.3,0.6-1.3,1.3v4.8h-6.4c-0.7,0-1.3,0.6-1.3,1.3v13.7c0,0.7,0.6,1.3,1.3,1.3h18.9c0.7,0,1.3-0.6,1.3-1.3V20.5C35.8,19.8,35.2,19.2,34.5,19.2z"
        />
        <path
          fill="#FFFFFF"
          d="M29,29.8h-1.1c-0.5,0-0.8,0.4-0.8,0.8v3.4h-5.9v-3.4c0-0.5-0.4-0.8-0.8-0.8h-1.1v4.8h9.8V29.8z"
        />
        <path
          fill="#FFFFFF"
          d="M29.5,22c-1.3,1.9-3.4,3.1-5.7,3.1c-2.3,0-4.4-1.2-5.7-3.1H29.5z"
        />
      </g>
    </svg>
  );
}
