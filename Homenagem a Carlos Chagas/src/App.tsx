import { useEffect, useState } from 'react'
import portrait from './assets/carlos-chagas-retrato.jpg'
import laboratoryPortrait from './assets/carlos-chagas-laboratorio.jpg'
import berenice from './assets/berenice-soares.jpg'
import fiocruz from './assets/castelo-fiocruz.webp'
import editorialLab from './assets/laboratorio-editorial.webp'

type IconName = 'arrow' | 'book' | 'close' | 'menu' | 'microscope' | 'quote' | 'top'

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    microscope: <><path d="M6 18h8M3 22h18M14 22a7 7 0 0 0 0-14h-1" /><path d="m9 14 3-3M8 2l4 4-5 5-4-4Z" /></>,
    quote: <><path d="M3 21c3 0 7-1 7-8V5c0-1.3-.8-2-2-2H4c-1.2 0-2 .7-2 2v6c0 1.2.8 2 2 2h2c0 3-1 4-3 5v3ZM15 21c3 0 7-1 7-8V5c0-1.3-.8-2-2-2h-4c-1.2 0-2 .7-2 2v6c0 1.2.8 2 2 2h2c0 3-1 4-3 5v3Z" /></>,
    top: <><path d="m18 15-6-6-6 6" /></>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

const timeline = [
  { year: '1879', title: 'Nascimento em Minas Gerais', text: 'Carlos Ribeiro Justiniano Chagas nasce em 9 de julho, na Fazenda Bom Retiro, em Oliveira. Perde o pai ainda pequeno e cresce sob os cuidados da mãe, Mariana Cândida.' },
  { year: '1897', title: 'A escolha pela medicina', text: 'Após uma breve passagem pela engenharia, ingressa na Faculdade de Medicina do Rio de Janeiro. Ali encontra mestres como Miguel Couto e se aproxima da medicina experimental.' },
  { year: '1903', title: 'Tese sobre a malária', text: 'Conclui o curso com uma tese desenvolvida em Manguinhos sobre os aspectos hematológicos da malária, orientada por Oswaldo Cruz.' },
  { year: '1907', title: 'O laboratório em Lassance', text: 'É enviado ao norte de Minas para combater a malária entre trabalhadores da Estrada de Ferro Central do Brasil. Instala seu laboratório em um vagão ferroviário.' },
  { year: '1909', title: 'Uma descoberta sem precedentes', text: 'Identifica o Trypanosoma cruzi e diagnostica a infecção em Berenice, de dois anos. Descreve o agente, o vetor, reservatórios, manifestações e epidemiologia da nova doença.' },
  { year: '1910', title: 'Reconhecimento científico', text: 'Ingressa na Academia Nacional de Medicina em uma vaga criada especialmente para recebê-lo. Sua descoberta alcança repercussão internacional.' },
  { year: '1917', title: 'Direção de Manguinhos', text: 'Com a morte de Oswaldo Cruz, assume a direção do Instituto Oswaldo Cruz, ampliando sua atuação científica e institucional.' },
  { year: '1918', title: 'Enfrentamento da gripe espanhola', text: 'Coordena ações de assistência e saúde pública no Rio de Janeiro durante a devastadora epidemia de influenza.' },
  { year: '1934', title: 'Uma vida dedicada à ciência', text: 'Morre no Rio de Janeiro, em 8 de novembro, aos 55 anos. Sua obra permanece como um marco singular da medicina tropical.' },
]

const curiosities = [
  ['01', 'Uma descrição única', 'Foi o primeiro cientista a descrever, praticamente sozinho, os elementos centrais de uma nova doença infecciosa: agente, vetor, reservatórios, quadro clínico e epidemiologia.'],
  ['02', 'Um destino diferente', 'Sua mãe desejava que seguisse engenharia. A mudança para a medicina definiria não apenas sua vida, mas um capítulo inteiro da ciência brasileira.'],
  ['03', 'Ciência sobre trilhos', 'Em Lassance, transformou um vagão da Estrada de Ferro Central do Brasil em laboratório, levando a pesquisa até onde o problema existia.'],
  ['04', 'Berenice, a primeira paciente', 'Em abril de 1909, a menina Berenice Soares de Moura, de dois anos, tornou-se o primeiro caso humano identificado da nova enfermidade.'],
  ['05', 'Uma homenagem ao mestre', 'Chagas nomeou o protozoário Trypanosoma cruzi em homenagem a Oswaldo Cruz, seu orientador e uma referência da saúde pública.'],
  ['06', 'Duas indicações ao Nobel', 'Seu nome foi indicado ao Nobel de Fisiologia ou Medicina em 1913 e 1921. Embora não tenha recebido o prêmio, sua obra ganhou alcance mundial.'],
  ['07', 'Na linha de frente em 1918', 'Durante a gripe espanhola, ajudou a organizar hospitais de emergência e a resposta sanitária no Rio de Janeiro.'],
  ['08', 'Outras pistas microscópicas', 'Seus estudos registraram formas pulmonares depois associadas ao gênero Pneumocystis, demonstrando a amplitude de suas observações.'],
]

const gallery = [
  { src: laboratoryPortrait, title: 'Carlos Chagas em seu tempo', note: 'Registro histórico do cientista brasileiro.' },
  { src: berenice, title: 'Berenice Soares de Moura', note: 'A primeira paciente diagnosticada, em 1909.' },
  { src: fiocruz, title: 'O castelo de Manguinhos', note: 'Sede histórica da Fundação Oswaldo Cruz, no Rio de Janeiro.' },
  { src: editorialLab, title: 'O ofício da descoberta', note: 'Reconstituição editorial de um laboratório do início do século XX.' },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeYear, setActiveYear] = useState(4)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Memória Carlos Chagas — início">
          <span className="brand-mark"><Icon name="microscope" size={19} /></span>
          <span><b>Memória</b><small>Carlos Chagas</small></span>
        </a>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Navegação principal">
          <a href="#historia" onClick={closeMenu}>História</a>
          <a href="#descoberta" onClick={closeMenu}>A descoberta</a>
          <a href="#linha-do-tempo" onClick={closeMenu}>Linha do tempo</a>
          <a href="#legado" onClick={closeMenu}>Legado</a>
          <a href="#homenagem" onClick={closeMenu}>Homenagem</a>
          <a className="nav-featured" href="#fontes" onClick={closeMenu}>Fontes</a>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}>
          <Icon name={menuOpen ? 'close' : 'menu'} size={23} />
        </button>
      </header>

      <main>
        <section id="inicio" className="hero">
          <img className="hero-bg" src={editorialLab} alt="" />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow light">Ciência, memória e Brasil <span>1879 — 1934</span></p>
            <h1>Carlos<br /><em>Chagas</em></h1>
            <p className="hero-lead">O médico que revelou ao mundo uma doença, seu agente e todo o seu ciclo — uma realização sem paralelo na história da medicina.</p>
            <a className="primary-button" href="#historia">Conheça esta história <Icon name="arrow" /></a>
          </div>
          <figure className="portrait-card">
            <div className="portrait-frame"><img src={portrait} alt="Retrato histórico de Carlos Chagas" /></div>
            <figcaption><b>Carlos Ribeiro Justiniano Chagas</b><span>Médico, cientista e sanitarista brasileiro</span></figcaption>
          </figure>
          <div className="hero-scroll"><span>Explore a história</span><i /></div>
        </section>

        <section className="intro section-pad">
          <div className="section-number">01</div>
          <div className="intro-heading">
            <p className="eyebrow">Uma história que merece ser lembrada</p>
            <h2>Onde a ciência encontra a coragem de <em>ver além.</em></h2>
          </div>
          <div className="intro-copy">
            <p className="lead-dropcap">No início do século XX, no interior de Minas Gerais, um jovem médico observou o que muitos não viam. Entre trilhos, casas de pau a pique e noites de trabalho ao microscópio, Carlos Chagas conectou pistas dispersas e mudou a história da medicina.</p>
            <p>Sua descoberta não nasceu apenas no laboratório. Nasceu da atenção às pessoas, às condições de vida e ao território. Chagas compreendeu que ciência e saúde pública deveriam caminhar juntas — uma visão ainda essencial no Brasil de hoje.</p>
          </div>
        </section>

        <section id="historia" className="story section-pad dark-section">
          <div className="story-image">
            <img src={laboratoryPortrait} alt="Carlos Chagas em fotografia histórica" />
            <span className="image-index">Acervo histórico · início do séc. XX</span>
          </div>
          <div className="story-content">
            <p className="eyebrow light">Quem foi Carlos Chagas?</p>
            <h2>Uma vida guiada pela <em>curiosidade</em> e pelo compromisso público.</h2>
            <p>Nascido em 1879, em Oliveira, Minas Gerais, Carlos Chagas viveu parte da infância em fazendas da região. Foi enviado ainda menino a colégios internos e, depois de iniciar estudos preparatórios em engenharia, escolheu a medicina.</p>
            <p>Na Faculdade de Medicina do Rio de Janeiro, aproximou-se da pesquisa experimental. Em Manguinhos, sob orientação de Oswaldo Cruz, defendeu em 1903 uma tese sobre a malária. Logo demonstraria uma habilidade rara: combinar investigação de campo, observação clínica, microscopia e ação sanitária.</p>
            <div className="story-stats">
              <div><strong>55</strong><span>anos de vida</span></div>
              <div><strong>1909</strong><span>ano da descoberta</span></div>
              <div><strong>2×</strong><span>indicado ao Nobel</span></div>
            </div>
          </div>
        </section>

        <section id="descoberta" className="discovery section-pad">
          <div className="discovery-heading">
            <div>
              <p className="eyebrow">A maior descoberta</p>
              <h2>Uma investigação<br />de <em>ciclo completo.</em></h2>
            </div>
            <p>Em Lassance, enquanto combatia a malária entre trabalhadores da ferrovia, Chagas soube de um inseto hematófago comum nas frestas das casas. O “barbeiro” se tornaria a primeira peça de uma investigação extraordinária.</p>
          </div>
          <div className="discovery-grid">
            {[
              ['01', 'O vetor', 'Ao examinar barbeiros, Chagas encontrou organismos flagelados no intestino dos insetos. O vetor era principalmente o Triatoma infestans, associado às moradias precárias.'],
              ['02', 'O parasita', 'Em 1908, identificou um novo protozoário. Batizou-o Trypanosoma cruzi, homenageando Oswaldo Cruz, e estudou seu desenvolvimento em laboratório.'],
              ['03', 'Os reservatórios', 'A investigação alcançou animais domésticos e silvestres, mostrando que o parasita circulava também entre outros mamíferos além dos seres humanos.'],
              ['04', 'A doença', 'Em 1909, encontrou o parasita no sangue de Berenice. Passou então a descrever manifestações agudas e crônicas da enfermidade que levaria seu nome.'],
            ].map(([n, title, text]) => (
              <article className="discovery-card" key={n}><span>{n}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
          <div className="science-note">
            <Icon name="microscope" size={30} />
            <p><strong>Um feito singular:</strong> Carlos Chagas articulou, em uma mesma pesquisa, o agente causador, o inseto transmissor, hospedeiros animais, o primeiro caso humano e as características clínicas e epidemiológicas da doença.</p>
          </div>
        </section>

        <section id="curiosidades" className="curiosities section-pad">
          <div className="curiosities-header">
            <p className="eyebrow light">Além dos livros</p>
            <h2>Oito fatos para conhecer <em>mais de perto.</em></h2>
          </div>
          <div className="curiosity-grid">
            {curiosities.map(([n, title, text]) => (
              <article key={n}><span>{n}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </section>

        <section id="linha-do-tempo" className="timeline section-pad">
          <div className="timeline-header">
            <div><p className="eyebrow">Uma vida em movimento</p><h2>Linha do <em>tempo</em></h2></div>
            <p>Selecione um ano para percorrer os momentos que transformaram uma vocação individual em patrimônio da ciência mundial.</p>
          </div>
          <div className="timeline-track" role="tablist" aria-label="Anos da vida de Carlos Chagas">
            {timeline.map((item, i) => (
              <button key={item.year} className={i === activeYear ? 'active' : ''} onClick={() => setActiveYear(i)} role="tab" aria-selected={i === activeYear}>
                <i /><span>{item.year}</span>
              </button>
            ))}
          </div>
          <article className="timeline-detail" key={activeYear}>
            <span className="timeline-big-year">{timeline[activeYear].year}</span>
            <div><p>Capítulo {String(activeYear + 1).padStart(2, '0')}</p><h3>{timeline[activeYear].title}</h3><p>{timeline[activeYear].text}</p></div>
          </article>
        </section>

        <section className="gallery-section section-pad">
          <div className="gallery-heading"><div><p className="eyebrow">Memória em imagens</p><h2>Fragmentos de uma <em>época</em></h2></div><p>Registros preservam rostos, espaços e vestígios de uma descoberta que ultrapassou seu tempo.</p></div>
          <div className="gallery-grid">
            {gallery.map((item, i) => <button key={item.title} className={`gallery-item gallery-${i + 1}`} onClick={() => setLightbox(i)}><img src={item.src} alt={item.title} /><span><b>{item.title}</b><small>Ver imagem</small></span></button>)}
          </div>
          <p className="gallery-credit">Imagens históricas: Wikimedia Commons · composição editorial criada para este projeto.</p>
        </section>

        <section id="legado" className="legacy">
          <div className="legacy-image"><img src={fiocruz} alt="Castelo histórico de Manguinhos, sede da Fiocruz" /></div>
          <div className="legacy-content">
            <p className="eyebrow light">Do Brasil para o mundo</p>
            <h2>Um legado que permanece <em>vivo.</em></h2>
            <p>A obra de Chagas ajudou a consolidar a medicina tropical e mostrou que enfrentar doenças exige compreender também habitação, pobreza, território e acesso à saúde.</p>
            <ul>
              <li><b>Ciência integrada</b><span>Uniu campo, laboratório, clínica e epidemiologia em uma única investigação.</span></li>
              <li><b>Saúde pública</b><span>Defendeu políticas nacionais e levou atenção às populações do interior.</span></li>
              <li><b>Impacto contemporâneo</b><span>A doença de Chagas ainda afeta milhões de pessoas, e sua prevenção continua sendo um desafio global.</span></li>
            </ul>
          </div>
        </section>

        <section id="homenagem" className="tribute section-pad">
          <Icon name="quote" size={48} />
          <p className="eyebrow">Por trás desta homenagem</p>
          <h2>“Conhecer a história é reconhecer aqueles que fizeram parte dela. Homenagear é manter viva a memória de quem deixou sua contribuição para o mundo.”</h2>
          <div className="tribute-copy">
            <p>O nome de Carlos Chagas foi escolhido para inspirar este projeto por representar uma união rara entre conhecimento, coragem e compromisso humano. Sua história nos lembra que grandes transformações podem começar com um olhar atento e com a decisão de servir à sociedade.</p>
            <p>Valorizar sua memória é também valorizar a ciência brasileira. Conhecer o passado nos ajuda a preservar nossa identidade, compreender o presente e imaginar com mais responsabilidade o futuro.</p>
          </div>
        </section>

        <section id="fontes" className="sources section-pad">
          <div className="sources-title"><Icon name="book" size={26} /><div><p className="eyebrow">Para continuar a pesquisa</p><h2>Fontes e referências</h2></div></div>
          <div className="source-list">
            {[
              ['Casa de Oswaldo Cruz / Fiocruz', 'Biografia, acervo histórico e trajetória científica de Carlos Chagas.', 'https://basearch.coc.fiocruz.br/index.php/carlos-chagas'],
              ['Fundação Oswaldo Cruz', 'Portal da Doença de Chagas: história, transmissão, diagnóstico e cuidado.', 'https://portal.fiocruz.br/doenca/doenca-de-chagas'],
              ['Academia Nacional de Medicina', 'Memória institucional e perfil acadêmico de Carlos Chagas.', 'https://www.anm.org.br/carlos-ribeiro-justiniano-das-chagas/'],
              ['Organização Mundial da Saúde', 'Dados atuais e panorama internacional sobre a doença de Chagas.', 'https://www.who.int/health-topics/chagas-disease'],
            ].map(([title, desc, href]) => <a href={href} target="_blank" rel="noreferrer" key={title}><span><b>{title}</b><small>{desc}</small></span><Icon name="arrow" /></a>)}
          </div>
          <p className="source-note">Conteúdo elaborado com base em instituições científicas e de memória. Consulta recomendada para aprofundamento e contextualização.</p>
        </section>
      </main>

      <footer>
        <div className="footer-top">
          <div className="author-intro"><p className="eyebrow light">Sobre a autora</p><h2>Daphne<br /><em>Pereira</em></h2><span>Estudante · Escola Estadual Dr. João Beraldo</span></div>
          <div className="author-copy">
            <p>Este projeto foi desenvolvido por Daphne Pereira, estudante da Escola Estadual Dr. João Beraldo.</p>
            <p>Sou uma pessoa que gosta de conhecer, valorizar e homenagear histórias que fazem parte da nossa memória. Acredito que cada lugar possui personagens, acontecimentos e histórias que merecem ser lembrados e compartilhados.</p>
            <p>Gosto especialmente de homenagear histórias relacionadas ao lugar onde nasci, pois acredito que valorizar nossas origens é também uma forma de reconhecer nossa identidade, nossa cultura e as pessoas que contribuíram para construir a história.</p>
            <p>Esta homenagem a Carlos Chagas representa minha admiração pela ciência, pelo conhecimento e pela importância de preservar histórias que jamais devem ser esquecidas.</p>
          </div>
        </div>
        <div className="footer-bottom"><span>Projeto histórico-cultural · 2025</span><b>Memória Carlos Chagas</b><span>Ciência brasileira, memória viva.</span></div>
      </footer>

      {showTop && <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Voltar ao topo"><Icon name="top" /></button>}
      {lightbox !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label={gallery[lightbox].title} onClick={() => setLightbox(null)}>
        <button aria-label="Fechar imagem" onClick={() => setLightbox(null)}><Icon name="close" size={28} /></button>
        <figure onClick={e => e.stopPropagation()}><img src={gallery[lightbox].src} alt={gallery[lightbox].title} /><figcaption><b>{gallery[lightbox].title}</b><span>{gallery[lightbox].note}</span></figcaption></figure>
      </div>}
    </div>
  )
}
