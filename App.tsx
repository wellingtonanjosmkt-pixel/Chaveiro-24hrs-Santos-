
import React, { useEffect, useState } from 'react';
import { 
  Phone, 
  Clock, 
  ShieldCheck, 
  MapPin, 
  Key, 
  Car, 
  Home, 
  ChevronRight, 
  Star,
  User,
  Wrench,
  MessageCircle
} from 'lucide-react';

// --- Constants ---
const PHONE_NUMBER = "+5513996598727";
const PHONE_DISPLAY = "(13) 99659-8727";
const WHATSAPP_LINK = "https://wa.me/5513996598727?text=Olá,%20preciso%20de%20um%20chaveiro%20em%20Santos.";
const OWNER_NAME = "José Antônio";

// --- Components ---

const FloatingCallButton: React.FC = () => {
  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 px-4 md:hidden">
      <div className="flex gap-2">
        <a 
          href={`tel:${PHONE_NUMBER}`}
          className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white font-bold text-lg py-4 rounded-full shadow-2xl pulse-animation"
        >
          <Phone className="w-5 h-5 fill-current" />
          Ligar
        </a>
        <a 
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 bg-emerald-500 text-white font-bold text-lg py-4 rounded-full shadow-2xl"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          WhatsApp
        </a>
      </div>
    </div>
  );
};

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-yellow-500 p-2.5 rounded-xl shadow-sm">
            <Key className="w-6 h-6 text-slate-900" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-tight text-slate-900 leading-none">
              Chaveiro <span className="text-yellow-600">24h</span>
            </span>
            <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest mt-0.5">Santos - SP</span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <a 
            href={`tel:${PHONE_NUMBER}`}
            className="flex items-center gap-2 text-slate-900 font-bold hover:text-yellow-600 transition-colors"
          >
            <Phone className="w-5 h-5 text-yellow-500" />
            {PHONE_DISPLAY}
          </a>
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-500 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 hover:bg-emerald-600 transition-all shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
};

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&q=80&w=1920" 
          alt="Locksmith background" 
          className="w-full h-full object-cover opacity-10"
        />
      </div>
      <div className="container mx-auto px-4 relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-5 py-2 rounded-full font-bold text-sm mb-8 border border-red-200">
            <Clock className="w-4 h-4 animate-pulse" />
            ATENDIMENTO EM MINUTOS – SANTOS E REGIÃO
          </div>
          <h1 className="text-4xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-8">
            Chaveiro 24 Horas em Santos – <span className="text-yellow-600">Rapidez</span> e Segurança
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 mb-12 leading-relaxed max-w-3xl mx-auto font-medium">
            Perdeu a chave ou ficou trancado do lado de fora? O Chaveiro do José Antônio resolve seu problema agora mesmo com preço justo e agilidade.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <a 
              href={`tel:${PHONE_NUMBER}`}
              className="bg-slate-900 text-white px-10 py-6 rounded-2xl font-bold text-2xl flex items-center justify-center gap-4 hover:bg-slate-800 transition-all shadow-2xl hover:-translate-y-1"
            >
              <Phone className="w-7 h-7 text-yellow-500 fill-current" />
              Ligar Agora
            </a>
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-500 text-white px-10 py-6 rounded-2xl font-bold text-2xl flex items-center justify-center gap-4 hover:bg-emerald-600 transition-all shadow-2xl hover:-translate-y-1"
            >
              <MessageCircle className="w-7 h-7 fill-current" />
              WhatsApp
            </a>
          </div>
          
          <div className="mt-20 flex flex-wrap justify-center items-center gap-8 text-slate-500 font-semibold border-t border-gray-200 pt-10">
             <div className="flex items-center gap-2"><ShieldCheck className="w-6 h-6 text-green-500" /> Profissional de Confiança</div>
             <div className="flex items-center gap-2"><Star className="w-6 h-6 text-yellow-500" /> Preço Justo</div>
             <div className="flex items-center gap-2"><MapPin className="w-6 h-6 text-red-500" /> Chegamos em Minutos</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ServiceCard: React.FC<{ icon: React.ReactNode, title: string, description: string }> = ({ icon, title, description }) => (
  <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
    <div className="bg-slate-50 w-16 h-16 flex items-center justify-center rounded-2xl mb-6 text-slate-900 group-hover:bg-yellow-500 group-hover:text-slate-900 transition-colors">
      {icon}
    </div>
    <h3 className="text-2xl font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-gray-600 text-lg leading-relaxed">{description}</p>
  </div>
);

const Services: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 uppercase tracking-tight">Nossos Serviços</h2>
          <div className="h-2 w-28 bg-yellow-500 mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <ServiceCard 
            icon={<Home className="w-8 h-8" />} 
            title="Abertura de Portas" 
            description="Residenciais e comerciais. Abertura técnica especializada sem danos à sua porta." 
          />
          <ServiceCard 
            icon={<Car className="w-8 h-8" />} 
            title="Abertura de Veículos" 
            description="Atendimento rápido para carros nacionais e importados com chaves trancadas dentro." 
          />
          <ServiceCard 
            icon={<Wrench className="w-8 h-8" />} 
            title="Troca de Fechaduras" 
            description="Trocas imediatas de cilindros e fechaduras para garantir a sua nova segurança." 
          />
          <ServiceCard 
            icon={<ShieldCheck className="w-8 h-8" />} 
            title="Instalação de Segurança" 
            description="Instalação de travas auxiliares e reforços contra invasões em sua residência." 
          />
          <ServiceCard 
            icon={<Clock className="w-8 h-8" />} 
            title="Plantão Emergencial" 
            description="Sempre prontos para atender você 24 horas por dia, 7 dias por semana." 
          />
          <ServiceCard 
            icon={<User className="w-8 h-8" />} 
            title="Atendimento Técnico" 
            description="Serviço limpo, profissional e com garantia de quem entende do que faz." 
          />
        </div>
      </div>
    </section>
  );
};

const Benefits: React.FC = () => {
  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-10 leading-tight">Excelência em Atendimento 24h</h2>
            <ul className="space-y-8">
              {[
                { title: "Chegada Rápida em Santos", desc: "Equipe móvel estrategicamente posicionada para o menor tempo de espera." },
                { title: "Chaveiro José Antônio", desc: "Profissionalismo, ética e discrição em todos os serviços realizados." },
                { title: "Preço Justo e Transparente", desc: "Você sabe quanto vai pagar antes do serviço começar. Sem taxas ocultas." },
                { title: "Atendimento Full-Time", desc: "Domingos, feriados ou altas horas da madrugada. Estamos aqui para você." }
              ].map((benefit, i) => (
                <li key={i} className="flex gap-6 group">
                  <div className="flex-shrink-0 bg-yellow-500/20 p-3 rounded-2xl group-hover:bg-yellow-500 transition-colors duration-300">
                    <ChevronRight className="w-7 h-7 text-yellow-500 group-hover:text-slate-900" />
                  </div>
                  <div>
                    <h4 className="font-bold text-2xl mb-2 group-hover:text-yellow-500 transition-colors">{benefit.title}</h4>
                    <p className="text-slate-400 text-lg leading-relaxed">{benefit.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-slate-800 transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1622322062602-0e86cc036306?auto=format&fit=crop&q=80&w=800" 
                alt="Chaveiro Profissional em Serviço" 
                className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Areas: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50 border-y border-gray-100">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-10">Onde atendemos?</h2>
        <div className="inline-flex items-center justify-center gap-4 bg-white px-8 py-4 rounded-3xl shadow-sm border border-gray-200 mb-8">
          <MapPin className="w-10 h-10 text-red-500" />
          <span className="text-3xl font-bold text-slate-900 tracking-tight">Santos e Baixada Santista</span>
        </div>
        <p className="max-w-3xl mx-auto text-gray-600 text-xl leading-relaxed font-medium">
          Gonzaga, Ponta da Praia, Boqueirão, Aparecida, Embaré, Centro, Morros, Zona Noroeste e todos os bairros de Santos. Atendimento estendido para cidades vizinhas sob consulta.
        </p>
      </div>
    </section>
  );
};

const FinalCTA: React.FC = () => {
  return (
    <section className="py-24 bg-yellow-500 relative overflow-hidden">
      <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
        <Key className="w-96 h-96" />
      </div>
      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 leading-tight">
          NÃO FIQUE PARA FORA!
        </h2>
        <p className="text-2xl text-slate-800 mb-12 font-bold max-w-2xl mx-auto">
          Resolva seu problema agora com o Chaveiro 24 Horas em Santos. Atendimento imediato garantido.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a 
            href={`tel:${PHONE_NUMBER}`}
            className="inline-flex items-center justify-center gap-4 bg-slate-900 text-white px-12 py-7 rounded-2xl font-black text-2xl hover:bg-slate-800 transition-all hover:scale-105 shadow-2xl pulse-animation w-full sm:w-auto"
          >
            <Phone className="w-8 h-8 fill-current text-yellow-500" />
            LIGAR AGORA
          </a>
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-4 bg-white text-emerald-600 border-4 border-emerald-500 px-12 py-7 rounded-2xl font-black text-2xl hover:bg-emerald-50 transition-all hover:scale-105 shadow-2xl w-full sm:w-auto"
          >
            <MessageCircle className="w-8 h-8 fill-current" />
            WHATSAPP
          </a>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-36 md:pb-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 mb-16">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-yellow-500 p-2.5 rounded-xl shadow-lg">
                <Key className="w-8 h-8 text-slate-900" />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-2xl tracking-tight leading-none">
                  Chaveiro <span className="text-yellow-500">24h</span>
                </span>
                <span className="text-xs font-bold text-red-500 uppercase tracking-widest mt-1">Santos - SP</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed text-lg">
              Soluções emergenciais em chaves e fechaduras sob o comando de {OWNER_NAME}. Atendimento ágil e profissional em toda a região de Santos.
            </p>
          </div>
          <div>
            <h4 className="text-2xl font-bold mb-8">Contatos de Emergência</h4>
            <div className="space-y-6">
              <div className="flex items-center gap-4 bg-slate-900/50 p-3 rounded-2xl border border-slate-800">
                <div className="bg-slate-800 p-2 rounded-lg"><User className="w-6 h-6 text-yellow-500" /></div>
                <span className="text-slate-300 font-medium">Proprietário: {OWNER_NAME}</span>
              </div>
              <a 
                href={`tel:${PHONE_NUMBER}`}
                className="flex items-center gap-4 hover:text-yellow-500 transition-colors group bg-slate-900/50 p-3 rounded-2xl border border-slate-800"
              >
                <div className="bg-slate-800 p-2 rounded-lg group-hover:bg-yellow-500 transition-colors"><Phone className="w-6 h-6 group-hover:text-slate-900" /></div>
                <span className="text-2xl font-black tracking-tight">{PHONE_DISPLAY}</span>
              </a>
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 hover:text-emerald-400 transition-colors group bg-slate-900/50 p-3 rounded-2xl border border-slate-800"
              >
                <div className="bg-slate-800 p-2 rounded-lg group-hover:bg-emerald-500 transition-colors"><MessageCircle className="w-6 h-6 group-hover:text-white" /></div>
                <span className="text-xl font-bold italic">Chamar no WhatsApp</span>
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-2xl font-bold mb-8">Serviços Disponíveis</h4>
            <ul className="text-slate-400 space-y-3 text-lg">
              <li className="hover:text-yellow-500 transition-colors">• Abertura Residencial de Emergência</li>
              <li className="hover:text-yellow-500 transition-colors">• Abertura de Veículos Nacionais e Importados</li>
              <li className="hover:text-yellow-500 transition-colors">• Substituição e Manutenção de Fechaduras</li>
              <li className="hover:text-yellow-500 transition-colors">• Instalação de Sistemas de Segurança</li>
              <li className="hover:text-yellow-500 transition-colors">• Plantão 24 Horas em Toda Santos</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-900 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-base font-medium">
          <p>© {new Date().getFullYear()} Chaveiro 24 Horas Santos - Profissional {OWNER_NAME}.</p>
          <div className="flex gap-4">
            <ShieldCheck className="w-6 h-6 text-yellow-500/50" />
            <span>Serviço Autorizado e Seguro</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-yellow-200 selection:text-slate-900">
      <Header />
      <Hero />
      <Services />
      <Benefits />
      <Areas />
      <FinalCTA />
      <Footer />
      <FloatingCallButton />
    </div>
  );
}
