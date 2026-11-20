import { Link } from 'react-router-dom';

const LINKS = [
  { to: '/servicos/geladeiras', label: 'Conserto de geladeiras' },
  { to: '/servicos/ar-condicionado-split', label: 'Ar-condicionado Split' },
  { to: '/servicos/lava-e-seca', label: 'Lava e seca' },
  { to: '/servicos/lavadoras', label: 'Lavadoras' },
  { to: '/servicos/cooktops', label: 'Cooktops' },
  { to: '/vrf-hisense', label: 'VRF Hisense' },
];

export const ServiceLinks = () => (
  <ul className="flex flex-wrap gap-2 mt-4">
    {LINKS.map((l) => (
      <li key={l.to}>
        <Link to={l.to} className="inline-block text-sm border border-slate-200 px-3 py-1.5 text-slate-600 hover:border-blue-500 hover:text-blue-600 transition-colors">{l.label}</Link>
      </li>
    ))}
  </ul>
);

const Block = ({ title, children, testid }) => (
  <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200" data-testid={testid}>
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 text-[15px] text-slate-500 leading-relaxed">
      <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-slate-900">{title}</h2>
      {children}
    </div>
  </section>
);

export const ContactSeoText = () => (
  <Block title="Atendimento Mastermaq em Belo Horizonte" testid="contact-seo-text">
    <p>A Mastermaq Assistência Técnica atende Belo Horizonte e região metropolitana há mais de 30 anos, com conserto, manutenção e instalação de eletrodomésticos de alto padrão. Nossa sede fica na R. Descalvado, 636A, no bairro Renascença, e o atendimento é feito em domicílio, com hora marcada.</p>
    <h3 className="font-heading text-base font-semibold text-slate-800">Como solicitar um técnico</h3>
    <p>Você pode abrir sua ordem de serviço diretamente pelo site, falar com a nossa equipe pelo WhatsApp ou ligar para (31) 3422-5293, de segunda a sexta, das 09:00 às 18:00. Informe o aparelho, a marca, o modelo e o defeito: assim o técnico já chega preparado para o diagnóstico.</p>
    <h3 className="font-heading text-base font-semibold text-slate-800">Taxa de visita</h3>
    <p>Em Belo Horizonte, a visita técnica custa R$ 100,00. Fora de BH, até 60 km, R$ 150,00, e acima disso o valor é proporcional à distância. A taxa cobre deslocamento e diagnóstico, e o pagamento pode ser feito online por Pix, cartão ou boleto.</p>
    <p>Atendemos geladeiras, ar-condicionado, lava e seca, lavadoras, cooktops, fornos, coifas, adegas e muito mais, das marcas HQ, Franke, Hisense, Gorenje, Bertazzoni, Lofra, Liebherr, Viking, Daikin, Elettromec e Tecno.</p>
    <ServiceLinks />
  </Block>
);

export const BlogSeoText = () => (
  <Block title="Dicas de manutenção de eletrodomésticos" testid="blog-seo-text">
    <p>No blog da Mastermaq você encontra orientações práticas da nossa equipe técnica para usar, limpar e conservar seus eletrodomésticos. A manutenção preventiva reduz o consumo de energia, evita defeitos e prolonga a vida útil de geladeiras, aparelhos de ar-condicionado, lavadoras, lava e seca, cooktops e fornos.</p>
    <p>Os conteúdos são escritos a partir de mais de 30 anos de experiência em assistência técnica em Belo Horizonte, atendendo marcas de alto padrão. Quando o problema exigir um profissional, conte com técnicos treinados, peças originais e garantia de 90 dias em todos os serviços.</p>
    <ServiceLinks />
  </Block>
);

export const ArticleHelpText = () => (
  <section className="mt-14 pt-10 border-t border-slate-200 space-y-4 text-[15px] text-slate-500 leading-relaxed" data-testid="article-help-text">
    <h2 className="font-heading text-xl font-semibold text-slate-900">Precisa de um técnico?</h2>
    <p>Se o seu aparelho continua com defeito mesmo após seguir estas dicas, evite reparos caseiros. A Mastermaq Assistência Técnica atende Belo Horizonte e região com técnicos especializados, peças originais e garantia de 90 dias. Solicite o atendimento pelo site, pelo WhatsApp ou pelo telefone (31) 3422-5293.</p>
    <ServiceLinks />
  </section>
);
