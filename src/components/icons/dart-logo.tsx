import type { SVGProps } from 'react';

export function DartLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
    >
      <title>Dart Logo</title>
      <path fill="#01579B" d="M24 4.1L9.3 18.8l6.1 6.1 8.6-8.6z" />
      <path fill="#027DFD" d="M24 29.5l-6.1-6.1H9.3l14.7 14.7z" />
      <path fill="#40C4FF" d="M24 29.5l8.6 8.6 6.1-6.1-8.6-8.6z" />
      <path fill="#00B0FF" d="M32.6 23.4l-8.6-8.6 8.6-8.6 6.1 6.1z" />
    </svg>
  );
}
