import { Link } from "@/i18n/navigation";
import { ArrowIcon } from "./Icons";

const VARIANTS = {
  light: "bg-paper text-ink hover:bg-paper/85",
  outline: "border border-paper/50 text-paper hover:bg-paper hover:text-ink",
  dark: "bg-ink text-paper hover:bg-ink-soft",
  outlineDark: "border border-ink/35 text-ink hover:bg-ink hover:text-paper",
};

export default function Button({ href, children, variant = "light", arrow = true, className = "", ...rest }) {
  const cls = `group inline-flex min-h-12 items-center justify-center gap-3 whitespace-nowrap px-7 text-[0.9375rem] font-normal transition-colors duration-300 ${VARIANTS[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && (
        <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
      )}
    </>
  );

  // Same-page anchors and external links use a plain <a>
  if (href.startsWith("#") || /^(https?:|mailto:|tel:)/.test(href)) {
    const external = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(external ? { rel: "noopener" } : {})} {...rest}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}