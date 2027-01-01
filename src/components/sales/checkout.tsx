import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreditCard, LockKeyhole, Mail, QrCode, ShieldCheck } from 'lucide-react';
import { checkoutSchema, type CheckoutFields } from '@/lib/checkout';
import { attribution, type Angle } from '@/lib/offer';
import { cn } from '@/lib/utils';
import { SectionHeading } from './common';
export interface CheckoutProps { angle: Angle; search: string }
export function Checkout({ angle, search }: CheckoutProps) {
 const [notice,setNotice] = useState(false);
 const {register,handleSubmit,watch,setValue,formState:{errors}} = useForm<CheckoutFields>({ resolver:zodResolver(checkoutSchema), defaultValues:{method:'pix',name:'',email:'',cpf:'',number:'',expiry:'',cvv:'',holder:''} });
 const method=watch('method');
 const meta=attribution(search);
 const field = (key: 'name'|'email'|'cpf'|'number'|'expiry'|'cvv'|'holder', label:string, placeholder:string, maxLength=100) => <label className="form-field" key={key}><span>{label}</span><input {...register(key)} placeholder={placeholder} maxLength={maxLength} type={key==='email'?'email':key==='cvv'?'password':'text'} inputMode={['cpf','number','cvv'].includes(key)?'numeric':key==='email'?'email':'text'} autoComplete={key==='name'?'name':key==='email'?'email':'off'} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key]?`${key}-error`:undefined}/>{errors[key] && <small id={`${key}-error`} role="alert">{errors[key]?.message}</small>}</label>;
 return <section id="checkout" className="section page-width checkout-section"><SectionHeading label="SEU PRÓXIMO MOMENTO DE DESCOBERTA" title="Leve o Palavra Certa para sua rotina"/><div className="checkout-card"><div className="checkout-summary"><span className="icon-tile"><LockKeyhole size={22}/></span><div><h3>Palavra Certa — 60 Enigmas de Sílabas</h3><p>PDF para imprimir + 3 bônus</p></div><div className="checkout-total"><small>Total</small><strong>R$ 10,00</strong></div></div>
 <form noValidate onSubmit={handleSubmit(() => setNotice(true))} data-provider="pagar.me" data-angle={angle}>
 <input type="hidden" name="angle" value={angle}/><input type="hidden" name="metadata" value={JSON.stringify(meta)}/>
 {field('name','Nome completo','Seu nome e sobrenome')}{field('email','E-mail','O e-mail para receber o material')}{field('cpf','CPF','000.000.000-00',14)}
 <fieldset className="payment-options"><legend>Como você prefere pagar?</legend><div className="payment-tabs">{(['pix','card'] as const).map(m => <label key={m} className={cn('payment-tab',method===m && 'selected')}><input type="radio" value={m} {...register('method')} onChange={() => {setValue('method',m);setNotice(false);}}/>{m==='pix'?<QrCode size={21}/>:<CreditCard size={21}/>}<span>{m==='pix'?'Pix':'Cartão de crédito'}</span></label>)}</div></fieldset>
 {method==='pix'?<div className="pix-area"><div className="qr-placeholder" aria-label="Área reservada para o QR Code Pix"><QrCode size={64}/></div><div><h4>Seu Pix aparecerá aqui</h4><p>O QR Code e o código copia e cola serão gerados após a integração de pagamento.</p><input aria-label="Código Pix copia e cola" placeholder="Código Pix aguardando integração" readOnly disabled/></div></div>:<div className="card-fields">{field('number','Número do cartão','0000 0000 0000 0000',23)}<div className="form-two">{field('expiry','Validade','MM/AA',7)}{field('cvv','CVV','•••',4)}</div>{field('holder','Nome do titular','Como aparece no cartão')}</div>}
 <div className="checkout-stage"><LockKeyhole size={15}/><p>Checkout em preparação. Nenhum pagamento será cobrado nesta etapa. Use apenas dados de teste.</p></div>
 <button className="cta checkout-submit" type="submit"><LockKeyhole size={18}/>Quero o Palavra Certa por R$ 10</button>
 {notice && <p className="integration-notice" role="status">Campos validados. O pagamento ainda não está disponível: falta conectar o Pagar.me. Nenhuma cobrança foi realizada e nenhum dado foi enviado.</p>}
 <div className="checkout-badges"><span><CreditCard/>Pix ou cartão</span><span><Mail/>Acesso imediato pelo e-mail<small>após confirmar o pagamento</small></span><span><ShieldCheck/>Compra segura<small>após integrar o pagamento</small></span></div>
 </form></div></section>;
}
