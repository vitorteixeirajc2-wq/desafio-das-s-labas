export const angles = {
  jogo: { headline: 'Ela já conhece as letras, mas ainda trava nos sons das sílabas?', subtitle: 'No Palavra Certa, a criança descobre a palavra com 4 pistas: quantas sílabas tem, como começa, como termina e o que é. São 60 desafios prontos para imprimir.' },
  turma: { headline: 'Uma carta por dia para aquecer a turma na alfabetização', subtitle: '60 enigmas de sílabas alinhados à BNCC para usar com a turma toda, em grupos ou em duplas — é só imprimir, ler as pistas e deixar a turma descobrir.' },
  casa: { headline: '5 minutos por dia, sem tela, para destravar as sílabas em casa', subtitle: 'Você lê as 4 pistas, seu filho descobre a palavra e confere na carta-resposta. Brincadeira de detetive que treina a leitura sem parecer lição.' },
  familia: { headline: 'Um jogo de pistas para a família inteira brincar e aprender junto', subtitle: '60 desafios de sílabas para jogar em família: um lê as pistas, os outros tentam adivinhar a palavra. Quem acerta mais?' },
  ferias: { headline: 'Nas férias, poucos minutos de jogo por dia mantêm a leitura viva', subtitle: 'Sem tela e sem cobrança: 60 enigmas de sílabas para imprimir e brincar nas férias, no ritmo da criança.' },
  enigma: { headline: 'Quantas sílabas tem? Como começa? Como termina? Descubra a palavra', subtitle: 'Cada carta do Palavra Certa é um enigma de 4 pistas. A criança junta os sons, dá o palpite e vira a carta-resposta para conferir.' },
  imprime: { headline: 'Imprimiu, recortou, jogou: 60 desafios de sílabas prontos', subtitle: 'Baralho digital em PDF para imprimir em casa, na escola ou na papelaria — funciona até em preto e branco, sem precisar de impressora colorida.' },
  kit: { headline: 'O kit completo: 60 desafios em 6 temas + 3 bônus', subtitle: 'Bichos, alimentos, casa, escola, natureza e diversão, cada tema com cartas-desafio e cartas-resposta ilustradas, mais 3 bônus para render a semana inteira.' },
} as const;
export type Angle = keyof typeof angles;
export function resolveAngle(search: string): Angle {
  const p = new URLSearchParams(search).get('p');
  return p && Object.hasOwn(angles, p) ? p as Angle : 'jogo';
}
export const PRICE = 10;
export const themes = [
  { name: 'Bichos', description: 'Animais de casa, da fazenda e da natureza.' },
  { name: 'Alimentos', description: 'Frutas, lanches e comidas do dia a dia.' },
  { name: 'Dentro de Casa', description: 'Os objetos que fazem parte do cotidiano da criança.' },
  { name: 'Vida Escolar', description: 'Materiais da mochila e descobertas da sala de aula.' },
  { name: 'Mundo Natural', description: 'Céu, chuva, mar, plantas e belas paisagens.' },
  { name: 'Diversão e Passeios', description: 'Brinquedos, parque e momentos de lazer.' },
] as const;
export const bonuses = [
  { name: 'Mapa das Sílabas', description: 'Uma tabela ilustrada para encontrar o GA, o TO e tantos outros sons enquanto a criança aprende as sílabas.', value: 9 },
  { name: '5 Formas de Brincar', description: 'Individual, em dupla, em grupo, contra o relógio ou com placar: cinco jeitos de fazer o jogo render a semana inteira.', value: 8 },
  { name: 'Crie Seu Enigma', description: 'Cartas em branco e 30 palavras extras para escrever as próprias pistas e desafiar a turma ou a família.', value: 8 },
] as const;
export function attribution(search: string) {
  const params = new URLSearchParams(search);
  return { angle: resolveAngle(search), parameters: Object.fromEntries(params.entries()), total: PRICE };
}
