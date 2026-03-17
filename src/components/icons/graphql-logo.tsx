import type { SVGProps } from 'react';

export function GraphqlLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 400 400"
    >
      <title>GraphQL Logo</title>
      <g fill="currentColor">
        <path d="M62.3 234.3l-28.8 16.6-28.7-16.6V201l28.7-16.6 28.8 16.6v33.3zM200 400l-83.1-47.9V255.4L200 303.3l83.1-47.9v96.7L200 400zM42.1 140.3l83.1-48V44.4L42.1 92.3v48zm-1.3 2.9l28.8 16.6V126.5l-28.8-16.6v33.3zM200 196.7L34.8 100 200 3.3l165.2 96.7L200 196.7zM358 140.3l-83.1-48V44.4L358 92.3v48zm1.3 2.9l-28.8 16.6V126.5l28.8-16.6v33.3zM200 215.3l-54.3-31.3v62.6L200 278l54.3-31.4v-62.6L200 215.3zM62.3 65.7L33.5 49.1 4.8 65.7v33.3L33.5 115.6l28.8-16.6V65.7zM337.7 65.7l28.8 16.6 28.7-16.6V32.4l-28.7-16.6-28.8 16.6v33.3z" />
      </g>
    </svg>
  );
}
