import type { SVGProps } from 'react';

export function FirebaseLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
    >
      <title>Firebase Logo</title>
      <path fill="#FFCA28" d="M10.1,44.2l2.3-17.5L4.4,18.4L10.1,44.2z" />
      <path fill="#FFA000" d="M24,4.2l-6.2,28.8l-7.7,11.2L24,4.2z" />
      <path fill="#FFC107" d="M43.6,18.4l-30-1.1L24,4.2L43.6,18.4z" />
      <polygon fill="#FFB300" points="24,4.2 13.6,17.3 43.6,18.4" />
    </svg>
  );
}
