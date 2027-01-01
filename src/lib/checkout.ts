import { z } from 'zod';
export const checkoutSchema = z.object({
  name: z.string().trim().min(3, 'Informe seu nome completo.').refine(v => v.split(/\s+/).length >= 2, 'Informe nome e sobrenome.'),
  email: z.email('Digite um e-mail válido.'),
  cpf: z.string().refine(v => /^\d{11}$/.test(v.replace(/\D/g,'')), 'O CPF deve ter 11 dígitos.'),
  method: z.enum(['pix','card']),
  number: z.string(), expiry: z.string(), cvv: z.string(), holder: z.string(),
}).superRefine((v,ctx) => {
  if (v.method !== 'card') return;
  const checks = [ ['number', /^\d{13,19}$/.test(v.number.replace(/\s/g,'')), 'Confira o número do cartão.'], ['expiry', /^(0[1-9]|1[0-2])\s*\/\s*\d{2}$/.test(v.expiry), 'Use MM/AA.'], ['cvv', /^\d{3,4}$/.test(v.cvv), 'Informe 3 ou 4 dígitos.'], ['holder', v.holder.trim().length >= 3, 'Informe o nome do titular.'] ] as const;
  for (const [field,valid,message] of checks) if (!valid) ctx.addIssue({ code: 'custom', path:[field], message });
});
export type CheckoutFields = z.infer<typeof checkoutSchema>;
// Only the future server-side Pagar.me adapter may create an order or change payment status.
export const paymentIntegration = { provider: 'pagar.me', connected: false } as const;
// Tracking stays off until the owner supplies IDs and consent requirements are configured.
export const trackingIntegration = { metaPixelId: null, ga4Id: null, clarityId: null };
