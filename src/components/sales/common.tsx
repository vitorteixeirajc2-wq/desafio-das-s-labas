import { ArrowDown, ArrowRight, BookOpen, Check, Printer, ShieldCheck, Users } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';
export interface SectionHeadingProps { label?: string; title: string; children?: ReactNode }
export function SectionHeading({ label, title, children }: SectionHeadingProps) {
  return <header className="section-heading">{label && <span className="eyebrow">{label}</span>}<h2>{title}</h2>{children && <p>{children}</p>}</header>;
}
export interface ScrollButtonProps extends ComponentProps<'button'> { target: string; children: ReactNode }
export function ScrollButton({ target, children, className, ...props }: ScrollButtonProps) {
  return <button {...props} className={cn('cta', className)} onClick={() => document.getElementById(target)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' })}>{children}{target === 'temas' ? <ArrowDown size={18}/> : <ArrowRight size={18}/>}</button>;
}
export function ProductBadges() {
  return <div className="product-badges"><span><BookOpen/>60 desafios em 6 temas + 3 bônus</span><span><ShieldCheck/>Alinhado à BNCC</span><span><Users/>Sala de aula, reforço ou casa</span></div>;
}
export function Brand() { return <div className="brand"><span className="brand-symbol"><BookOpen size={23}/></span><span>palavra<span className="text-primary">certa</span><small>BRINCAR. DESCOBRIR. APRENDER.</small></span></div>; }
export function CheckLine({ children }: { children: ReactNode }) { return <div className="check-line"><Check size={17}/><span>{children}</span></div>; }
export function DigitalNote() { return <span className="digital-note"><Printer size={14}/> Material digital · Imprima e recorte</span>; }
