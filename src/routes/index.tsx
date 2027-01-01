import { createFileRoute, useRouterState } from '@tanstack/react-router';
import { Hero } from '@/components/sales/hero';
import { Themes } from '@/components/sales/themes';
import { Learning } from '@/components/sales/learning';
import { Bonuses, Offer, Guarantee } from '@/components/sales/offer';
import { Checkout } from '@/components/sales/checkout';
import { Faq, Footer } from '@/components/sales/faq';
import { resolveAngle } from '@/lib/offer';
export const Route = createFileRoute('/')({
  // All search values stay intact; the closed angle list is resolved without rewriting the URL.
  validateSearch: (search: Record<string, unknown>): Record<string, unknown> => search,
  head: () => ({ meta: [
    { title: 'Palavra Certa — 60 Enigmas de Sílabas para Alfabetização' },
    { name: 'description', content: 'Um baralho digital com 60 desafios de sílabas em 6 temas e 3 bônus. Imprima e brinque na escola, no reforço ou em casa. Alinhado à BNCC.' },
    { property: 'og:title', content: 'Palavra Certa — aprender pode ser uma brincadeira' },
    { property: 'og:description', content: '60 desafios de sílabas, 6 temas e 3 bônus. Um jogo de 4 pistas pronto para imprimir.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: SalesPage,
});
function SalesPage() {
  // Router location exists during SSR, so the very first hero already uses the right angle.
  const search = useRouterState({ select: s => s.location.searchStr });
  const angle = resolveAngle(search);
  return <main data-angle={angle} data-testid="sales-page"><Hero angle={angle}/><Themes/><Learning/><Bonuses/><Offer/><Checkout angle={angle} search={search}/><Guarantee/><Faq/><Footer/></main>;
}
