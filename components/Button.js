import Link from "next/link";

const baseStyles =
  "inline-flex items-center justify-center rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-70";

const variants = {
  primary:
    "bg-sky-600 px-5 py-3 text-white shadow-[0_14px_30px_-18px_rgba(2,132,199,0.8)] hover:-translate-y-0.5 hover:bg-sky-500 focus-visible:outline-sky-600",
  secondary:
    "border border-slate-300 bg-white px-5 py-3 text-slate-700 shadow-[0_10px_20px_-18px_rgba(15,23,42,0.55)] hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-slate-400",
  ghost:
    "px-4 py-2 text-slate-700 hover:bg-slate-100 focus-visible:outline-slate-400",
};

export default function Button({ href, variant = "primary", className = "", children, ...props }) {
  const classes = `${baseStyles} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
