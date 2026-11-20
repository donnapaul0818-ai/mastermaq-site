import { Link } from 'react-router-dom';

const P = ({ children }) => <p className="text-[15px] text-slate-500 leading-relaxed">{children}</p>;

export const ServiceSeoText = ({ service, brands }) => {
  const n = service.name.toLowerCase();
  const brandList = brands.length ? brands.join(', ') : 'as principais marcas do mercado';
  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200" data-testid="service-seo-text">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">
        <div className="space-y-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-slate-900">Conserto de {n} em Belo Horizonte</h2>
          <P>A Mastermaq Assistência Técnica realiza conserto, manutenção preventiva e, quando aplicável, instalação de {n} em Belo Horizonte e região metropolitana. São mais de 30 anos de experiência e mais de 28 mil clientes atendidos, com técnicos treinados nas especificações de cada fabricante.</P>
          <P>Atendemos {n} das marcas {brandList}. Utilizamos peças originais, que garantem encaixe correto, desempenho de fábrica e maior vida útil ao aparelho. Todos os serviços têm garantia de 90 dias.</P>
        </div>
        <div className="space-y-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-slate-900">Como funciona o atendimento</h2>
          <h3 className="font-heading text-base font-semibold text-slate-800">1. Abertura da ordem de serviço</h3>
          <P>Você solicita o atendimento pelo site, WhatsApp ou telefone (31) 3422-5293, informando o modelo e o defeito do seu equipamento.</P>
          <h3 className="font-heading text-base font-semibold text-slate-800">2. Visita técnica e diagnóstico</h3>
          <P>O técnico vai até o local, avalia o aparelho e apresenta o diagnóstico com orçamento transparente antes de qualquer reparo. A taxa de visita cobre deslocamento e diagnóstico.</P>
          <h3 className="font-heading text-base font-semibold text-slate-800">3. Reparo com garantia</h3>
          <P>Com a sua aprovação, o conserto é realizado com peças originais. Você acompanha tudo pelo portal do cliente.</P>
        </div>
        <div className="space-y-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-slate-900">Quando chamar um técnico</h2>
          <P>Sintomas como {service.problems.slice(0, 3).map((p) => p.toLowerCase()).join(', ')} indicam que o aparelho precisa de avaliação. Evite reparos caseiros: além de agravar o defeito, eles podem comprometer a segurança elétrica e a garantia do produto.</P>
        </div>
        <div className="space-y-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-slate-900">Regiões atendidas</h2>
          <P>Atendemos todos os bairros de Belo Horizonte, como Savassi, Lourdes, Funcionários, Belvedere, Buritis, Pampulha, Cidade Nova e Renascença, além de Nova Lima, Contagem, Betim e Lagoa Santa. Veja também <Link to="/servicos" className="text-blue-600 hover:underline">todos os serviços</Link> e <Link to="/contato" className="text-blue-600 hover:underline">fale com a Mastermaq</Link>.</P>
        </div>
      </div>
    </section>
  );
};
