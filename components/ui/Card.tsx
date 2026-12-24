import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLElement> & {
  as?: "article" | "section" | "div";
};

export default function Card({
  as = "article",
  ...props
}: CardProps) {
  if (as === "section") {
    return <section {...props} />;
  }

  if (as === "div") {
    return <div {...props} />;
  }

  return <article {...props} />;
}
