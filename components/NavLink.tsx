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
      className={`rounded-lg px-2.5 py-1.5 text-sm font-medium no-underline transition-colors aria-[current=page]:bg-destaque-fundo aria-[current=page]:font-semibold aria-[current=page]:text-destaque hover:bg-superficie-hover hover:text-principal ${
        ativo ? 'text-destaque' : 'text-suave'
      } ${className}`}
    >
      {children}
    </Link>
  );
}
