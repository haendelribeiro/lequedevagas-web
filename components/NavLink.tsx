'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export default function NavLink({ href, children, className = '' }: Props) {
  const pathname = usePathname();
  const ativo = href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <Link
      href={href}
      aria-current={ativo ? 'page' : undefined}
      className={`rounded-lg px-2.5 py-1.5 text-sm no-underline transition-colors aria-[current=page]:bg-superficie aria-[current=page]:font-semibold aria-[current=page]:text-principal hover:text-principal ${
        ativo ? 'text-principal' : 'text-suave'
      } ${className}`}
    >
      {children}
    </Link>
  );
}
