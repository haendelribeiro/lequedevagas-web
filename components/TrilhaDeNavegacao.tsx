import Link from 'next/link';

export type ItemTrilha = {
  rotulo: string;
  href?: string;
};

export default function TrilhaDeNavegacao({ itens }: { itens: ItemTrilha[] }) {
  return (
    <nav aria-label="Localização" className="text-xs text-suave">
      <ol className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0">
        {itens.map((item, indice) => {
          const ultimo = indice === itens.length - 1;
          return (
            <li key={`${item.rotulo}-${indice}`} className="flex items-center gap-1.5">
              {indice > 0 && <span aria-hidden="true">/</span>}
              {item.href && !ultimo ? (
                <Link
                  href={item.href}
                  className="text-suave no-underline hover:text-principal hover:underline"
                >
                  {item.rotulo}
                </Link>
              ) : (
                <span aria-current={ultimo ? 'page' : undefined} className="font-medium text-principal">
                  {item.rotulo}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
