import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-stone">
      <Link href="/" className="hover:text-obsidian transition-colors">
        Home
      </Link>
      {items.map((item, idx) => (
        <span key={item.label} className="flex items-center gap-1.5">
          <ChevronRight className="h-3.5 w-3.5 text-hairline" />
          {item.href && idx < items.length - 1 ? (
            <Link href={item.href} className="hover:text-obsidian transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-obsidian font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
