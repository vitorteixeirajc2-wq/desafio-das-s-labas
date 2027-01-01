import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { SectionHeading, Brand } from './common';
const faqs = [
 ['Para qual idade serve?','Para crianças em alfabetização, da pré-escola ao 1º e 2º ano, e também no reforço escolar. Se a criança ainda não lê, o adulto lê as pistas para ela.'],
 ['Posso usar com a turma inteira?','Sim! Jogue com toda a turma, em grupos, em duplas ou individualmente. Você pode imprimir as cópias necessárias para suas próprias turmas.'],
 ['Funciona em casa com uma criança só?','Funciona, sim. Reserve alguns minutos, leia as pistas e deixe a criança descobrir a palavra. O aprendizado entra na rotina como uma brincadeira.'],
 ['O material segue a BNCC?','Sim. As habilidades e os códigos relacionados ao material estão descritos nesta página para ajudar no planejamento das atividades.'],
 ['Vou receber cartas físicas pelo correio?','Não. O Palavra Certa é um baralho digital em PDF, pronto para você imprimir e recortar. Não há envio de produto físico.'],
 ['Preciso de impressora colorida?','Não precisa. A impressão colorida valoriza as ilustrações, mas o jogo também funciona em preto e branco. Imprima em casa, na escola ou na papelaria.'],
 ['Como recebo o material?','Depois da confirmação do pagamento, o acesso ao material chega no e-mail informado na compra.'],
 ['Posso compartilhar ou revender?','O material é para uso pessoal, com sua família ou suas próprias turmas. Não é permitido revender, repassar os arquivos ou publicá-los.'],
];
export function Faq() { return <section className="section page-width faq-section"><SectionHeading label="AINDA TEM ALGUMA DÚVIDA?" title="Perguntas frequentes"/><Accordion type="single" collapsible className="faq-list">{faqs.map(([question,answer]) => <AccordionItem key={question} value={question??''}><AccordionTrigger>{question}</AccordionTrigger><AccordionContent>{answer}</AccordionContent></AccordionItem>)}</Accordion></section>; }
export function Footer() { return <footer className="footer"><Brand/><p>Produto digital em PDF. Nenhum material físico é enviado.</p><div className="legal-spaces"><span>Termos de uso <small>em preparação</small></span><span>Privacidade <small>em preparação</small></span></div><small>© {new Date().getFullYear()} Palavra Certa. Todos os direitos reservados.</small></footer>; }
