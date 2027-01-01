import { Sparkles } from 'lucide-react';
import { angles, type Angle } from '@/lib/offer';
import { Brand, DigitalNote, ProductBadges, ScrollButton } from './common';
import { media } from './media';
export function Hero({ angle }: { angle: Angle }) {
  const copy = angles[angle];
  return <><div className="top-strip"><Sparkles size={14}/>60 desafios + 3 bônus</div><section className="hero page-width">
    <Brand/><div className="hero-kicker"><span/> APRENDER PODE SER UMA BRINCADEIRA</div>
    <h1>{copy.headline}</h1><p className="hero-subtitle">{copy.subtitle}</p>
    <div className="hero-image-wrap"><span className="print-badge"><strong>60</strong>desafios prontos<br/>para imprimir</span><img className="hero-image" src={media.kit} width={1200} height={800} alt="Mockup ilustrativo do baralho Palavra Certa com caixas dos seis temas e cartas ilustradas" fetchPriority="high"/><span className="bonus-sticker">+ 3 bônus<small>para brincar mais</small></span></div>
    <ProductBadges/><ScrollButton target="temas">Ver as cartas</ScrollButton><DigitalNote/>
  </section></>;
}
