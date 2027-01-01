import { describe, expect, it } from 'vitest';
import { angles, attribution, PRICE, resolveAngle, themes, bonuses } from '@/lib/offer';
import { checkoutSchema } from '@/lib/checkout';
describe('Ângulos e oferta Palavra Certa', () => {
 for (const angle of Object.keys(angles)) it(`seleciona o ângulo ${angle}`, () => { expect(resolveAngle(`?p=${angle}`)).toBe(angle); });
 for (const query of ['', '?p=', '?p=qualquer-coisa', '?p=__proto__']) it(`usa jogo para ${query || 'sem parâmetro'}`, () => { expect(resolveAngle(query)).toBe('jogo'); });
 it('preserva UTMs, p e fbclid na atribuição', () => { expect(attribution('?p=turma&utm_source=meta&utm_campaign=teste&fbclid=abc')).toEqual({angle:'turma',parameters:{p:'turma',utm_source:'meta',utm_campaign:'teste',fbclid:'abc'},total:10}); });
 it('mantém preço único para todos os ângulos', () => { for(const angle of Object.keys(angles)) expect(attribution(`?p=${angle}`).total).toBe(10); expect(PRICE).toBe(10); });
 it('mantém seis temas, três bônus e total R$97', () => { expect(themes).toHaveLength(6);expect(bonuses).toHaveLength(3);expect(themes.length*12 + bonuses.reduce((n,b)=>n+b.value,0)).toBe(97); });
});
const valid = {name:'Pessoa Teste',email:'teste@example.com',cpf:'12345678901',method:'pix',number:'',expiry:'',cvv:'',holder:''};
describe('Validação do checkout visual', () => {
 it('exige nome completo, e-mail e CPF', () => { const parsed=checkoutSchema.safeParse({...valid,name:'',email:'ruim',cpf:''});expect(parsed.success).toBe(false);if(!parsed.success)expect(parsed.error.issues.map(i=>i.path[0])).toEqual(expect.arrayContaining(['name','email','cpf'])); });
 it('não exige cartão para Pix', () => {expect(checkoutSchema.safeParse(valid).success).toBe(true);});
 it('exige os campos do cartão quando selecionado', () => {const parsed=checkoutSchema.safeParse({...valid,method:'card'});expect(parsed.success).toBe(false);if(!parsed.success)expect(parsed.error.issues.map(i=>i.path[0])).toEqual(expect.arrayContaining(['number','expiry','cvv','holder']));});
});
