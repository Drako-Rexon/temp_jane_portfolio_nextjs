import type { SVGProps } from 'react';

export function FlutterLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
    >
      <title>Flutter Logo</title>
      <path fill="#02569B" d="M29.5 4.1L9.4 24.2l6.1 6.1 20.1-20.1z" />
      <path fill="#027DFD" d="M29.5 29.5l-6.1 6.1h12.2l6.1-6.1z" />
      <path fill="#40C4FF" d="m15.5 24.2 8 8 6-6-8-8z" />
    </svg>
  );
}
