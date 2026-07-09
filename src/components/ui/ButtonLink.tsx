import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

type ButtonLinkProps = {
  children: React.ReactNode;
  href?: string;
  to?: string;
  onClick?: () => void;
  variant?: "dark" | "light" | "purple" | "outline";
};

export function ButtonLink({ children, href, to, onClick, variant = "dark" }: ButtonLinkProps) {
  const className = `button-link button-link--${variant}`;
  const content = (
    <>
      <span>{children}</span>
      <ArrowRight size={18} aria-hidden="true" />
    </>
  );

  if (to) {
    return (
      <Link className={className} to={to} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a className={className} href={href} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button className={className} type="button" onClick={onClick}>
      {content}
    </button>
  );
}
