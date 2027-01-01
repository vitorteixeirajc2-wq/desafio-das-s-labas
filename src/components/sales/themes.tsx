import { useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, MoveHorizontal } from 'lucide-react';
import { themes } from '@/lib/offer';
import { cn } from '@/lib/utils';
import { CheckLine, SectionHeading } from './common';
import { media } from './media';
export function Themes() {
  const [ref, api] = useEmblaCarousel({ align: 'start', containScroll: 'trimSnaps' });
  const [selected, setSelected] = useState(0);
  useEffect(() => { if (!api) return; const update = () => setSelected(api.selectedScrollSnap()); api.on('select', update); api.on('reInit', update); return () => { api.off('select', update); api.off('reInit', update); }; }, [api]);
  return <section id="temas" className="section page-width"><SectionHeading label="O QUE VOCÊ RECEBE" title="Um baralho com 6 temas e 60 desafios">Cada carta-desafio traz quatro pistas. E cada uma tem sua carta-resposta ilustrada para descobrir, ler e conferir.</SectionHeading>
    <div className="carousel-viewport" ref={ref}><div className="carousel-track">{themes.map((theme,i) => <article key={theme.name} className="theme-slide"><div className={cn('theme-card', `theme-tone-${i}`)}><span className="eyebrow">TEMA {i+1}</span><h3>{theme.name}</h3><p>{theme.description}</p><img src={media.themes[i]} width={512} height={512} alt={`Exemplo ilustrativo das cartas do tema ${theme.name}`} loading="lazy"/><div className="theme-details"><CheckLine>10 desafios com 4 pistas</CheckLine><CheckLine>10 cartas-resposta ilustradas</CheckLine></div></div></article>)}</div></div>
    <div className="carousel-controls"><button aria-label="Tema anterior" onClick={() => api?.scrollPrev()} disabled={selected===0}><ChevronLeft size={20}/></button><div className="carousel-dots">{themes.slice(0, api?.scrollSnapList().length ?? 6).map((t,i) => <button key={t.name} className={cn('carousel-dot', selected===i && 'active')} aria-label={`Ver tema ${t.name}`} aria-current={selected===i ? 'true' : undefined} onClick={() => api?.scrollTo(i)}/>)}</div><button aria-label="Próximo tema" onClick={() => api?.scrollNext()} disabled={!api || !api.canScrollNext()}><ChevronRight size={20}/></button></div>
    <p className="swipe-hint"><MoveHorizontal size={16}/>Deslize e conheça cada tema <span aria-live="polite">{selected+1} / 6</span></p>
  </section>;
}
