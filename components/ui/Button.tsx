import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
} from "react";

type ButtonVariant = "primary" | "secondary" | "light" | "outline-light";
type ButtonSize = "default" | "large";

type ButtonStyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

function buttonClassName({
  variant = "primary",
  size = "default",
  className,
}: ButtonStyleProps) {
  return [
    "button",
    `button-${variant}`,
    size === "large" ? "button-large" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");
}

export function Button({
  variant,
  size,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyleProps) {
  return (
    <button
      className={buttonClassName({ variant, size, className })}
      {...props}
    />
  );
}

export function ButtonLink({
  href,
  variant,
  size,
  className,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> &
  ButtonStyleProps & { href: string }) {
  return (
    <Link
      className={buttonClassName({ variant, size, className })}
      href={href}
      {...props}
    />
  );
}
