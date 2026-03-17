import type { SVGProps } from 'react';

export function NextjsLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      width="96"
      height="96"
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Next.js Logo</title>
      <path
        d="M51.292 23.3683L32.75 62.1183H40.516L44.862 50.7063H60.484L64.83 62.1183H72.596L53.916 23.3683H51.292ZM56.812 45.4743H48.49L52.652 33.7283L56.812 45.4743Z"
        fill="currentColor"
      ></path>
      <path
        d="M24 96H0V0H24V96Z"
        fill="currentColor"
        fillOpacity="0.2"
        className="dark:fill-white"
      ></path>
      <circle cx="48" cy="48" r="48" fill="currentColor" fillOpacity="0" />
    </svg>
  );
}
