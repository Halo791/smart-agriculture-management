import type { SVGProps } from "react";

export function AppLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 12h3" />
      <path d="M19 12h3" />
      <path d="M12 2v3" />
      <path d="M12 19v3" />
      <path d="M10.2 6.3C11 5.5 12 5 13.2 5c2 0 3.5 1.5 3.5 3.5s-1.5 3.5-3.5 3.5H6" />
      <path d="M12 12a4 4 0 0 0-8 0c0 2 1.5 4.5 4 6.5 2.5-2 4-4.5 4-6.5" />
    </svg>
  );
}
