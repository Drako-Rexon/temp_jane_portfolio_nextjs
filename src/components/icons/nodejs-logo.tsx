import type { SVGProps } from 'react';

export function NodejsLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      preserveAspectRatio="xMidYMid"
    >
      <title>Node.js Logo</title>
      <path
        fill="currentColor"
        d="m252.73,126.96c-.32-3.32-1.03-6.6-2.09-9.8l-48.4-111.02c-2.03-4.66-6.52-7.8-11.64-7.8H65.4c-5.12,0-9.61,3.14-11.64,7.8L5.36,117.16c-1.06,3.2-1.77,6.48-2.09,9.8H.01v2.08h2.26c.43,5.16,4.66,9.25,9.86,9.25,4.41,0,8.22-2.95,9.49-6.97h212.76c1.27,4.02,5.08,6.97,9.49,6.97,5.2,0,9.43-4.09,9.86-9.25h2.26v-2.08h-3.26ZM118.84,25.2h17.92l45.42,104.2h-17.7l-7.14-16.89h-41.97l-7.14,16.89h-17.7L118.84,25.2Zm9.09,24.12L119,70.57h17.72l-8.79-21.25Z"
      />
    </svg>
  );
}
