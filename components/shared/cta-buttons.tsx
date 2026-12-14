import Link from "next/link";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cta } from "@/lib/site";

type Props = Pick<ButtonProps, "size"> & { className?: string; label?: string };

export function QuoteButton({ size, className, label }: Props) {
  return (
    <Button asChild variant="primary" size={size} className={className}>
      <Link href={cta.quote.href}>{label ?? cta.quote.label}</Link>
    </Button>
  );
}

export function DemoButton({ size, className, onDark }: Props & { onDark?: boolean }) {
  return (
    <Button asChild variant={onDark ? "onDark" : "outline"} size={size} className={className}>
      <Link href={cta.demo.href}>{cta.demo.label}</Link>
    </Button>
  );
}
