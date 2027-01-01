import { Gift, ShieldCheck } from 'lucide-react';
import { bonuses, themes } from '@/lib/offer';
import { CheckLine, ScrollButton, SectionHeading } from './common';
import { media } from './media';
export function Bonuses() {
 return <section className="section page-width"><SectionHeading label="MAIS JEITOS DE APRENDER" title="Hoje você também leva 3 bônus">Um apoio a mais para transformar cada partida em uma nova descoberta.</SectionHeading><div className="three-grid">{bonuses.map((bonus,i) => <article className="bonus-card" key={bonus.name}><span className="bonus-label"><Gift size={14}/>BÔNUS {i+1}</span><img src={media.bonuses[i]} width={720} height={720} alt={`Material ilustrativo do bônus ${bonus.name}`} loading="lazy"/><div className="bonus-content"><h3>{bonus.name}</h3><p>{bonus.description}</p><div className="bonus-price"><del>De R$ {bonus.value}</del><strong>HOJE GRÁTIS</strong></div></div></article>)}</div></section>;
}
export function Offer() {
 return <section className="section offer-section"><div className="page-width"><SectionHeading label="UM KIT. MUITAS DESCOBERTAS." title="Tudo o que você recebe"/><div className="offer-panel"><div className="offer-image"><img src={media.kit} width={1200} height={800} alt="Mockup ilustrativo do kit completo Palavra Certa com caixa principal e seis temas" loading="lazy"/><p>60 desafios · 60 respostas ilustradas · 3 bônus</p></div><div className="offer-list">{themes.map(t => <div className="offer-row" key={t.name}><CheckLine><strong>Cartas do tema {t.name}</strong><small>10 desafios + 10 respostas ilustradas</small></CheckLine><span>R$ 12</span></div>)}{bonuses.map(b => <div className="offer-row bonus-row" key={b.name}><CheckLine><strong>Bônus: {b.name}</strong></CheckLine><span><del>R$ {b.value}</del><b>grátis</b></span></div>)}</div></div><div className="price-block"><p>Valor total: <del>R$ 97</del></p><h3>Hoje, tudo por <span>R$ <strong>10</strong></span></h3><p className="price-caption">Menos de R$ 0,20 por desafio</p><ScrollButton target="checkout">Quero o Palavra Certa por R$ 10</ScrollButton><p className="single-payment">Pagamento único. Material digital em PDF.</p></div></div></section>;
}
export function Guarantee() {
 return <section className="section page-width guarantee"><div className="guarantee-seal"><ShieldCheck size={30}/><strong>7</strong><span>DIAS DE GARANTIA</span></div><div><h2>Garantia incondicional de 7 dias</h2><p>Se o material não for o que você esperava, peça seu dinheiro de volta em até 7 dias. Sem perguntas, sem complicação.</p></div></section>;
}
