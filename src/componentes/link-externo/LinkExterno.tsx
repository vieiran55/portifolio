import type { AnchorHTMLAttributes } from "react";

export type LinkExternoProps = AnchorHTMLAttributes<HTMLAnchorElement>;

export default function LinkExterno({ children, ...props }: LinkExternoProps) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}
