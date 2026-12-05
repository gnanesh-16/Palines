import { BrandMark } from "@/components/brand-mark";
import "@palines/brand/navigation.css";
import Link from "next/link";

export const Brand = ({
  className = "palines-home-link",
  children,
}: {
  readonly children?: React.ReactNode;
  readonly className?: string;
}) => (
  <Link className={className} href="/" aria-label="Palines home">
    <BrandMark className="size-6 shrink-0" />
    {children}
  </Link>
);
