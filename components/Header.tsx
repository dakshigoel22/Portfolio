"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiBriefcase, FiFileText, FiLayers, FiMail, FiSearch, FiUser } from "react-icons/fi";

const LINKS = [
  { href: "/work", label: "Work", Icon: FiLayers },
  { href: "/research", label: "Research", Icon: FiSearch },
  { href: "/experience", label: "Experience", Icon: FiBriefcase },
  { href: "/about", label: "About", Icon: FiUser },
  { href: "/resume", label: "Resume", Icon: FiFileText },
  { href: "/contact", label: "Contact", Icon: FiMail },
];

export function Header() {
  const path = usePathname();
  return (
    <nav className="top wrapnav" aria-label="Main">
      <Link href="/" aria-label="Home" aria-current={path === "/" ? "page" : undefined}><b>DG</b></Link>
      {LINKS.map(({ href, label, Icon }) => (
        <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined}>
          <Icon aria-hidden /> <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}
