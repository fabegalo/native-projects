/**
 * Project content.
 *
 * Every statement below is taken from the projects' own README, STATUS and
 * docs on `main` (reviewed 2 Jan 2027). Do not add compatibility, gameplay,
 * FPS or platform claims that those documents do not make. Live numbers
 * (stars, releases, dates) come from the build-time GitHub snapshot instead.
 */
import media from './media.json';

export type L = { en: string; pt: string };
export type Slug = 'x360-native' | 'ps2-native' | 'xone-native' | 'ps3-native' | 'megadrive-native' | 'snes-native' | 'psp-native' | 'psvita-native' | 'n64-native' | 'ps1-native' | 'xbox-native' | 'nes-native' | 'dreamcast-native' | 'neogeo-native' | 'switch-native';

export type PlatformState = 'evidence' | 'package' | 'ci' | 'planned';

export interface Shot {
  id: string;
  kind: 'capture' | 'local-recreation';
  title: L;
  caption: L;
}

export interface Video {
  /** YouTube video id on the maintainer's channel. */
  id: string;
  title: L;
  caption: L;
  date: string;
  duration: string;
}

export interface Project {
  slug: Slug;
  name: string;
  console: string;
  maker: 'Microsoft' | 'Sony' | 'Sega' | 'Nintendo' | 'SNK';
  year: number;
  silicon: string;
  /** Short code shown on the hero die (architecture family). */
  isa: string;
  accent: string;
  accentSoft: string;
  tagline: L;
  summary: L;
  tech: L;
  /** One line for the home status table: the furthest point reached. */
  reached: L;
  status: { label: L; tone: 'release' | 'research' };
  /**
   * Release vs development vs research. `release` describes what the named
   * published release was tested with (null when nothing is published); the
   * tag and date shown beside it come from the GitHub snapshot.
   */
  stage: { release: L | null; main: L; research: L };
  intro: L[];
  goals: L[];
  pipeline: { title: L; body: L }[];
  matrix: { area: L; done: L; next: L }[];
  highlights: { date: string; text: L }[];
  platforms: { name: string; state: PlatformState; note?: L }[];
  shots: Shot[];
  videos: Video[];
  bannerAlt: L;
  bannerIsConcept: boolean;
  docs: { label: L; path: string }[];
  contributing: string | null;
  license: L;
  credits: L;
}

const both = (en: string, pt: string): L => ({ en, pt });

export const projects: Project[] = [
  {
    slug: 'x360-native',
    name: 'x360-native',
    console: 'Xbox 360',
    maker: 'Microsoft',
    year: 2005,
    silicon: 'Xenon PowerPC · Xenos GPU',
    isa: 'PPC',
    accent: '#5bd95b',
    accentSoft: '#1f7a2a',
    tagline: both(
      'Static PowerPC recompilation with a ReXGlue compatibility runtime.',
      'Recompilação estática de PowerPC com runtime de compatibilidade baseado no ReXGlue.',
    ),
    summary: both(
      'Analyzes the original PowerPC code before launch, generates C++ and compiles it into a native PC executable. A ReXGlue-based runtime recreates console services and translates Xenos graphics to the host GPU.',
      'Analisa o código PowerPC original antes da execução, gera C++ e o compila em um executável nativo para PC. Um runtime baseado no ReXGlue recria os serviços do console e traduz os gráficos Xenos para a GPU do host.',
    ),
    reached: both(
      'Original Dashboard 17559 → game → dashboard; Forza Horizon, Minecraft and Forza Horizon 2 reach gameplay, none certified',
      'Dashboard 17559 original → jogo → dashboard; Forza Horizon, Minecraft e Forza Horizon 2 chegam ao gameplay, nenhum certificado',
    ),
    tech: both('PowerPC AOT → C++ · ReXGlue · Xenos → D3D12', 'AOT PowerPC → C++ · ReXGlue · Xenos → D3D12'),
    status: { label: both('Experimental · public releases', 'Experimental · releases públicas'), tone: 'release' },
    stage: {
      release: { en: 'Stable 1.66.4 (28 Dec) has packages for Windows and Linux on x64 and ARM64 and for macOS on Intel. The one for Apple silicon will be added after its checks. It uses ReXGlue v0.16.1, corrects graphics in both renderers, prepares imported games again and no longer asks for a GitHub sign-in. Dashboard and game results come from Windows x64 only.', pt: 'A Stable 1.66.4 (28/12) traz pacotes para Windows e Linux em x64 e ARM64 e para macOS em Intel. O de Apple Silicon entra depois das verificações. Ela usa o ReXGlue v0.16.1, corrige gráficos nos dois renderizadores, volta a preparar os jogos importados e não pede mais login do GitHub. Os resultados com a dashboard e os jogos são só do Windows x64.' },
      main: { en: 'Dashboard 17559: original intro and audio, navigation, My Games, local profiles, Guide, launching a game and returning. On 20 Dec, with every per-game recipe removed in favour of generic AOT, the dashboard ran five verified transitions in a row (Motocross Madness, A World of Keflings, Skate 3); the return from Skate 3 and gameplay during that cycle are unconfirmed. Each game stops at the limits in the table below. Since 1.66.4, the launcher can also install add-ons and, for games with one executable, title updates.', pt: 'Dashboard 17559: intro e áudio originais, navegação, My Games, perfis locais, Guide, iniciar um jogo e retornar. Em 20/12, com todas as receitas por jogo removidas em favor do AOT genérico, a dashboard fez cinco transições verificadas seguidas (Motocross Madness, A World of Keflings, Skate 3); o retorno do Skate 3 e a jogabilidade nesse ciclo não foram confirmados. Cada jogo para nos limites da tabela abaixo. Depois da 1.66.4, o launcher também instala conteúdo adicional (DLC) e, em jogos com um só executável, atualizações do jogo.' },
      research: { en: 'No game is certified as playable: campaigns and save/load are open for every title. Other dashboard revisions (7357 and 9199 do not reach Home), Native D3D12/Vulkan gameplay performance and runtime evidence on Linux, macOS and ARM64.', pt: 'Nenhum jogo é certificado como jogável: campanhas e save/load estão em aberto em todos os títulos. Outras revisões da dashboard (7357 e 9199 não chegam à Home), desempenho de gameplay no Native D3D12/Vulkan e evidência de runtime no Linux, macOS e ARM64.' },
    },
    intro: [
      both(
        'x360-native is an open research platform for running Xbox 360 software through static PowerPC recompilation. No JIT or instruction interpreter runs in the main path; a compatibility runtime built on ReXGlue (v0.16.1) still recreates console services and translates Xenos graphics work to the host GPU.',
        'O x360-native é uma plataforma aberta de pesquisa para rodar software de Xbox 360 por recompilação estática de PowerPC. Nenhum JIT ou interpretador de instruções roda no caminho principal; um runtime de compatibilidade baseado no ReXGlue (v0.16.1) ainda recria os serviços do console e traduz o trabalho gráfico do Xenos para a GPU do host.',
      ),
      both(
        'The original Xbox 360 dashboard is a target in its own right. Boot, navigation, My Games, launching a prepared game and returning to the dashboard are tracked as compatibility flows. The desktop app imports and prepares your local content; it does not replace the dashboard.',
        'A dashboard original do Xbox 360 é um objetivo próprio. Boot, navegação, My Games, iniciar um jogo preparado e voltar à dashboard são acompanhados como fluxos de compatibilidade. O app de desktop importa e prepara o seu conteúdo local; ele não substitui a dashboard.',
      ),
    ],
    goals: [
      both('Dependable first-time installation and preparation on a clean Windows system.', 'Instalação e preparação confiáveis na primeira execução em um Windows limpo.'),
      both('More original dashboard versions, each with its own matching resources and evidence.', 'Mais versões originais da dashboard, cada uma com seus próprios recursos correspondentes e evidências.'),
      both('Better profiles, Guide, XAM services and real game save/load.', 'Perfis, Guide e serviços XAM melhores, além de save/load real nos jogos.'),
      both('More titles through generic AOT improvements, not per-game hacks.', 'Mais títulos por meio de melhorias genéricas no AOT, sem hacks por jogo.'),
      both('Linux, macOS and ARM64 as separate targets with their own end-to-end validation.', 'Linux, macOS e ARM64 como alvos separados, com validação ponta a ponta própria.'),
    ],
    pipeline: [
      {
        title: both('Bring your own files', 'Seus próprios arquivos'),
        body: both('Inputs are identified by SHA-256 and matched to a dashboard or title profile. No Xbox content ships with the project.', 'As entradas são identificadas por SHA-256 e associadas a um perfil de dashboard ou título. Nenhum conteúdo do Xbox acompanha o projeto.'),
      },
      {
        title: both('Recompile ahead of time', 'Recompilação antecipada'),
        body: both('PowerPC code becomes C++ and then a native build, compiled locally on your machine.', 'O código PowerPC vira C++ e depois um build nativo, compilado localmente na sua máquina.'),
      },
      {
        title: both('Compatibility runtime', 'Runtime de compatibilidade'),
        body: both('Kernel/XAM services, storage, input and audio are reimplemented; Xenos commands and shaders are translated to the host GPU. The original kernel and firmware are not booted.', 'Serviços de kernel/XAM, armazenamento, entrada e áudio são reimplementados; comandos e shaders do Xenos são traduzidos para a GPU do host. O kernel e o firmware originais não são inicializados.'),
      },
      {
        title: both('Validate the real flow', 'Validação do fluxo real'),
        body: both('Each dashboard version and game build is checked against the flows it actually reaches, with dated evidence.', 'Cada versão da dashboard e build de jogo é verificado nos fluxos que realmente alcança, com evidências datadas.'),
      },
    ],
    matrix: [
      {
        area: both('Dashboard 17559 (Metro)', 'Dashboard 17559 (Metro)'),
        done: both('Original intro and audio, navigation, My Games, local profiles, Guide, game launch and return', 'Intro e áudio originais, navegação, My Games, perfis locais, Guide, iniciar jogo e retornar'),
        next: both('Several system services and settings are partial; one local user in slot 0', 'Vários serviços e configurações do sistema são parciais; um usuário local no slot 0'),
      },
      {
        area: both('Castle Crashers (Generic AOT)', 'Castle Crashers (AOT genérico)'),
        done: both('Generic AOT on main (20 Dec): menu, character select and the trial’s opening scene, with the opening screen at 59.34 FPS on Xenos Vulkan. The earlier per-game build launched from 17559, took input and returned to the dashboard', 'AOT genérico na main (20/12): menu, seleção de personagem e cena inicial do trial, com a tela de abertura a 59,34 FPS no Xenos Vulkan. O build anterior, específico do jogo, iniciava pela 17559, recebia entrada e voltava à dashboard'),
        next: both('Return, campaign, entitlement and saves on the generic path', 'Retorno, campanha, entitlement e saves no caminho genérico'),
      },
      {
        area: both('Forza Horizon', 'Forza Horizon'),
        done: both('Driving with input and audio, Guide/Xbox Home return to 17559', 'Direção com entrada e áudio, retorno à 17559 pelo Guide/Xbox Home'),
        next: both('Campaign, save/load', 'Campanha, save/load'),
      },
      {
        area: both('Minecraft (Generic AOT)', 'Minecraft (AOT genérico)'),
        done: both('Trial tutorial, movement and block breaking', 'Tutorial da versão trial, movimentação e quebra de blocos'),
        next: both('Save/reload, sustained play', 'Salvar/recarregar, jogo contínuo'),
      },
      {
        area: both('Forza Horizon 2 (Generic AOT)', 'Forza Horizon 2 (AOT genérico)'),
        done: both('Initial drive with HUD, minimap and input', 'Direção inicial com HUD, minimapa e entrada'),
        next: both('Campaign, save/reload, sustained play', 'Campanha, salvar/recarregar, jogo contínuo'),
      },
      {
        area: both('Motocross Madness (Generic AOT)', 'Motocross Madness (AOT genérico)'),
        done: both('Generic AOT on main (20 Dec): the Egypt tutorial with ground textures and shadows; 600 frames at the start line at 30 FPS', 'AOT genérico na main (20/12): tutorial do Egito com texturas e sombras no chão; 600 quadros na largada a 30 FPS'),
        next: both('Races, save/load', 'Corridas, save/load'),
      },
      {
        area: both('Charlie Murder', 'Charlie Murder'),
        done: both('AOT preparation and My Games routing; reached NetCF bootstrap', 'Preparação AOT e roteamento pela My Games; chegou ao bootstrap do NetCF'),
        next: both('XNA initialization, rendering, gameplay', 'Inicialização do XNA, renderização, gameplay'),
      },
      {
        area: both('Other original dashboards', 'Outras dashboards originais'),
        done: both('Isolated preparation and diagnostics for Retail 6770, 7357, 9199, 13604 and 15574; historical sessions showed Blades on 6770, Kinect/NXE panels on 13604 and Metro panels on 15574', 'Preparação e diagnósticos isolados para as Retail 6770, 7357, 9199, 13604 e 15574; sessões históricas mostraram a Blades na 6770, painéis Kinect/NXE na 13604 e painéis Metro na 15574'),
        next: both('7357 and 9199 did not reach Home; complete support is not established', '7357 e 9199 não chegaram à Home; suporte completo não estabelecido'),
      },
      {
        area: both('Dashboard 6717 (Blades)', 'Dashboard 6717 (Blades)'),
        done: both('Builds; historical navigation', 'Compila; navegação histórica'),
        next: both('Matching font/resource missing; diagnostic only', 'Falta a fonte/recurso correspondente; apenas diagnóstico'),
      },
      {
        area: both('Native D3D12 / Vulkan', 'Native D3D12 / Vulkan'),
        done: both('Experimental. Forza Horizon 2 played by hand on the same route: 29.9 FPS on Xenos D3D12 against 21.1 on Native D3D12 (1% lows 18.7 and 1.9); after a fix, Native measured 27.9 on a different route. On 30 Dec, a recorded scene of the same game went from 31.9 to 28.7 ms per frame (median) on Native, and Motocross Madness held its 30 FPS on both renderers after the first use', 'Experimental. Forza Horizon 2 jogado à mão na mesma rota: 29,9 FPS no Xenos D3D12 contra 21,1 no Native D3D12 (1% low de 18,7 e 1,9); depois de uma correção, o Native mediu 27,9 numa rota diferente. Em 30/12, uma cena gravada do mesmo jogo foi de 31,9 para 28,7 ms por quadro (mediana) no Native, e Motocross Madness manteve seus 30 FPS nos dois renderizadores depois do primeiro uso'),
        next: both('Gameplay performance is not certified and Xenos results do not transfer; an A/A check on 17 Dec found the Forza Horizon 2 replay sample unstable; stutter from first-time pipeline creation', 'Desempenho em gameplay não certificado, e resultados do Xenos não valem para ele; uma checagem A/A em 17/12 achou instável a amostra de replay do Forza Horizon 2; travadas na primeira criação de pipelines'),
      },
      {
        area: both('A World of Keflings (Generic AOT)', 'A World of Keflings (AOT genérico)'),
        done: both('Main, 19 Dec: Play Game → local profile through the 17559 Guide → New Game → Fire Pit tutorial with avatar; 480 frames in 16 s at 30 FPS', 'Main, 19/12: Play Game → perfil local pelo Guide da 17559 → New Game → tutorial Fire Pit com avatar; 480 quadros em 16 s a 30 FPS'),
        next: both('Movement and saving', 'Movimento e salvamento'),
      },
      {
        area: both('Skate 3 (Generic AOT)', 'Skate 3 (AOT genérico)'),
        done: both('Main, 20 Dec: language selection, opening and menu; a controller-connection fix stopped a wrong rumble request', 'Main, 20/12: escolha de idioma, abertura e menu; uma correção na conexão do controle eliminou um pedido errado de vibração'),
        next: both('Gameplay and in-game rumble', 'Gameplay e vibração em jogo'),
      },
      {
        area: both('Multi-disc games', 'Jogos de vários discos'),
        done: both('Main, 21 Dec: one library entry per game and a disc tray. A running game asks for the next disc through its own screen, and you insert it from the launcher, with F8 or from the Guide. In Forza Motorsport 3, the maintainer reported installing disc 2; the four copied packages match the disc', 'Main, 21/12: uma entrada por jogo na biblioteca e uma bandeja de disco. O jogo em execução pede o próximo disco pela própria tela, e você o insere pelo launcher, com F8 ou pelo Guide. No Forza Motorsport 3, o mantenedor relatou a instalação do disco 2; os quatro pacotes copiados são iguais aos do disco'),
        next: both('Gameplay after a disc change is not certified', 'O gameplay depois de uma troca de disco não é certificado'),
      },
      {
        area: both('Forza Motorsport 3', 'Forza Motorsport 3'),
        done: both('Main, 21 Dec: races driven by hand on Xenos D3D12. The road showed pieces of menu icons, and the maintainer reported it correct after the fix. One measured race at 1280×720 on an RTX 4070 averaged 51.0 FPS with the fix alone', 'Main, 21/12: corridas dirigidas à mão no Xenos D3D12. O asfalto mostrava pedaços de ícones do menu, e o mantenedor relatou a pista correta depois da correção. Uma corrida medida em 1280×720 numa RTX 4070 teve média de 51,0 FPS só com a correção'),
        next: both('Re-measure after a new preparation: a later change moved the extra work off the command thread. Campaign, save/load', 'Medir de novo depois de outra preparação: uma mudança posterior tirou o trabalho extra da thread de comandos. Campanha, save/load'),
      },
    ],
    highlights: [
      { date: '2026-12-30', text: both('On main, the experimental Native renderer draws a recorded Forza Horizon 2 scene in 28.7 ms per frame instead of 31.9. It still pauses longer than Xenos the first time a scene appears.', 'Na main, o renderizador experimental Native desenha uma cena gravada de Forza Horizon 2 em 28,7 ms por quadro, em vez de 31,9. Ele ainda trava mais que o Xenos na primeira vez que uma cena aparece.') },
      { date: '2026-12-29', text: both('On main, the launcher installs a game’s original title update. Your copy of the game and its saves are kept.', 'Na main, o launcher instala a atualização original de um jogo. A sua cópia do jogo e os saves são mantidos.') },
      { date: '2026-12-28', text: both('Stable 1.66.4: ReXGlue v0.16.1, graphics corrections in both renderers and a fix for imported games that stopped during preparation, such as Motocross Madness.', 'Stable 1.66.4: ReXGlue v0.16.1, correções gráficas nos dois renderizadores e uma correção para jogos importados que paravam na preparação, como Motocross Madness.') },
      { date: '2026-12-21', text: both('Multi-disc games work like on the console: one library entry, a disc tray and disc changes requested by the game itself. Forza Motorsport 3’s road textures are fixed on Xenos.', 'Jogos de vários discos funcionam como no console: uma entrada na biblioteca, uma bandeja de disco e trocas pedidas pelo próprio jogo. As texturas do asfalto do Forza Motorsport 3 foram corrigidas no Xenos.') },
      { date: '2026-12-20', text: both('Per-game recipes removed in favour of generic AOT. Dashboard 17559 ran five verified transitions in a row through Motocross Madness, A World of Keflings and Skate 3; library launches start faster (median 6.0 → 3.8 s before the process is created).', 'Receitas por jogo removidas em favor do AOT genérico. A Dashboard 17559 fez cinco transições verificadas seguidas passando por Motocross Madness, A World of Keflings e Skate 3; iniciar pela biblioteca ficou mais rápido (mediana de 6,0 → 3,8 s antes de criar o processo).') },
      { date: '2026-12-16', text: both('Stable 1.60.1: packages for six platform/architecture pairs with ReXGlue v0.15.0; only Windows x64 has end-to-end evidence. The 17559 avatar editor now uses saved clothing for partial previews.', 'Stable 1.60.1: pacotes para seis combinações de plataforma e arquitetura com ReXGlue v0.15.0; só o Windows x64 tem evidência ponta a ponta. O editor de avatar da 17559 agora usa as roupas salvas nas prévias parciais.') },
      {
        date: '2026-12-14',
        text: both('Main moved to stable ReXGlue v0.15.0, keeping the 303 earlier patches plus one new integration; all 304 patches and 539 files were re-verified by hash. On an RTX 4070 the intro and Dashboard 17559 opened on both Xenos and Native D3D12, and Forza Horizon 2 started from My Games to its Start screen, with Xbox Home returning to the dashboard. Gameplay, audio and performance are not yet accepted on this revision.', 'A main passou para o ReXGlue v0.15.0 estável, mantendo os 303 patches anteriores e uma integração nova; os 304 patches e 539 arquivos foram verificados de novo por hash. Numa RTX 4070, a intro e a Dashboard 17559 abriram tanto no Xenos quanto no Native D3D12, e o Forza Horizon 2 iniciou pelo Meus Jogos até a tela de Start, com o Início do Xbox voltando à dashboard. Gameplay, áudio e desempenho ainda não foram aceitos nesta revisão.'),
      },
      {
        date: '2026-12-10',
        text: both('Forza Horizon 2 on the experimental Native D3D12 backend, played by hand: 27.9 FPS average (1% low 5.8), up from 21.1 after a resolve submission fix. The default Xenos backend measured 29.9 FPS. The remaining stutter comes from first-time pipeline creation.', 'Forza Horizon 2 no backend experimental Native D3D12, jogado à mão: 27,9 FPS de média (1% low 5,8), contra 21,1 antes de uma correção no envio de resolves. O backend Xenos padrão mediu 29,9 FPS. As travadas que sobram vêm da primeira criação de pipelines.'),
      },
      {
        date: '2026-12-06',
        text: both('Release 1.52.6 moves to stable ReXGlue v0.13.1 and adds launcher storage management, portable user backups, verified optical-disc swaps and persistent shader caches.', 'A release 1.52.6 passa para o ReXGlue v0.13.1 estável e adiciona gerenciamento de armazenamento no launcher, backups portáteis de usuário, troca verificada de discos ópticos e caches persistentes de shaders.'),
      },
      {
        date: '2026-12-04',
        text: both('Isolated diagnostics for Retail dashboards 6770, 7357, 9199, 13604 and 15574, and original 1888 profile, Guide resources and gamer pictures restored.', 'Diagnósticos isolados para as dashboards Retail 6770, 7357, 9199, 13604 e 15574, e restauração do perfil, dos recursos do Guide e das gamer pictures originais da 1888.'),
      },
      {
        date: '2026-12-01',
        text: both('The maintainer confirmed the original 17559 avatar editor’s clothing thumbnails and save/return flow (before the v0.13.1 migration).', 'O mantenedor confirmou as miniaturas de roupas e o fluxo de salvar/retornar do editor de avatar original da 17559 (antes da migração para o v0.13.1).'),
      },
      {
        date: '2026-11-30',
        text: both('Release 1.45.7/1.45.8 moves to stable ReXGlue v0.12.0; the maintainer confirmed three Dashboard 17559 → Castle Crashers → dashboard cycles with intro, Guide, controls and audio.', 'A release 1.45.7/1.45.8 passa para o ReXGlue v0.12.0 estável; o mantenedor confirmou três ciclos Dashboard 17559 → Castle Crashers → dashboard com intro, Guide, controles e áudio.'),
      },
      {
        date: '2026-11-09',
        text: both('Original Avatar MiniCreator compiled AOT on Dashboard 17559: the chosen avatar and gamerpic are saved to the local profile.', 'Avatar MiniCreator original compilado via AOT na Dashboard 17559: o avatar e a gamerpic escolhidos são gravados no perfil local.'),
      },
    ],
    platforms: [
      { name: 'Windows x64', state: 'evidence', note: both('Primary configuration, Xenos D3D12 backend', 'Configuração principal, backend Xenos D3D12') },
      { name: 'Windows ARM64', state: 'package' },
      { name: 'Linux x64 / Steam Deck', state: 'package' },
      { name: 'Linux ARM64', state: 'package' },
      { name: 'macOS Apple Silicon', state: 'ci', note: both('Not in 1.66.4 yet; added after its checks', 'Ainda fora da 1.66.4; entra depois das verificações') },
      { name: 'macOS Intel', state: 'package' },
    ],
    shots: [
      {
        id: 'keflings-gameplay',
        kind: 'capture',
        title: both('A World of Keflings', 'A World of Keflings'),
        caption: both('Building on the ice.', 'Construção no gelo.'),
      },
      {
        id: 'most-wanted',
        kind: 'capture',
        title: both('Need for Speed Most Wanted', 'Need for Speed Most Wanted'),
        caption: both('Green car under the lights.', 'Carro verde sob os refletores.'),
      },
      {
        id: 'forza-horizon-driving',
        kind: 'capture',
        title: both('Forza Horizon', 'Forza Horizon'),
        caption: both('Driving along a mountain road.', 'Pilotagem em uma estrada de montanha.'),
      },
      {
        id: 'minecraft-tutorial-world',
        kind: 'capture',
        title: both('Minecraft', 'Minecraft'),
        caption: both('Exploring the tutorial world.', 'Exploração do mundo do tutorial.'),
      },
    ],
    videos: [
      {
        id: '94HSYyLHDlE',
        title: both('Forza Horizon 2 running natively on PC · Xbox 360 Dashboard', 'Forza Horizon 2 nativo no PC · Dashboard do Xbox 360'),
        caption: both('Recorded local session published on the maintainer’s channel. It shows a reached state, not certified gameplay.', 'Sessão local gravada e publicada no canal do mantenedor. Mostra um estado alcançado, não gameplay certificado.'),
        date: '2026-12-06',
        duration: '13:04',
      },
      {
        id: 'BiYYYbv1u5M',
        title: both('Forza Horizon running natively on PC · tech demo with achievements', 'Forza Horizon nativo no PC · tech demo com conquistas'),
        caption: both('Recorded local session published on the maintainer’s channel. It shows a reached state, not certified gameplay.', 'Sessão local gravada e publicada no canal do mantenedor. Mostra um estado alcançado, não gameplay certificado.'),
        date: '2026-10-21',
        duration: '7:58',
      },
      {
        id: 'r1QodQ3AYdw',
        title: both('Motocross Madness running natively on PC', 'Motocross Madness nativo no PC'),
        caption: both('Recorded local session published on the maintainer’s channel. It shows a reached state, not certified gameplay.', 'Sessão local gravada e publicada no canal do mantenedor. Mostra um estado alcançado, não gameplay certificado.'),
        date: '2026-10-21',
        duration: '3:30',
      },
    ],
    bannerAlt: both('Official x360-native banner with an Xbox 360 console and controller in neon green.', 'Banner oficial do x360-native com console e controle Xbox 360 em verde neon.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Project status', 'Status do projeto'), path: 'blob/main/STATUS.md' },
      { label: both('Compatibility matrix', 'Matriz de compatibilidade'), path: 'blob/main/docs/compatibility.md' },
      { label: both('Architecture', 'Arquitetura'), path: 'blob/main/docs/architecture.md' },
      { label: both('Dashboard', 'Dashboard'), path: 'blob/main/docs/dashboard.md' },
      { label: both('Build guide', 'Guia de build'), path: 'blob/main/docs/guides/BUILDING.md' },
      { label: both('Documentation index', 'Índice da documentação'), path: 'blob/main/docs/README.md' },
    ],
    contributing: 'blob/main/CONTRIBUTING.md',
    license: both(
      'Project code is BSD-3-Clause. Dependencies keep their own licenses (see THIRD_PARTY_NOTICES). Recompilation does not grant rights to redistribute original software or assets.',
      'O código do projeto é BSD-3-Clause. As dependências mantêm suas próprias licenças (veja THIRD_PARTY_NOTICES). A recompilação não concede direito de redistribuir software ou assets originais.',
    ),
    credits: both(
      'Built on the ReXGlue project and its contributors, and on the Xenia work on which ReXGlue’s compatibility runtime is based.',
      'Construído sobre o projeto ReXGlue e seus contribuidores, e sobre o trabalho do Xenia no qual o runtime de compatibilidade do ReXGlue se baseia.',
    ),
  },

  {
    slug: 'ps2-native',
    name: 'ps2-native',
    console: 'PlayStation 2',
    maker: 'Sony',
    year: 2000,
    silicon: 'Emotion Engine R5900 · IOP · VU0/VU1 · GS',
    isa: 'MIPS',
    accent: '#4cc9f0',
    accentSoft: '#155e75',
    tagline: both(
      'Ahead-of-time recompilation of games from your own discs on a shared native runtime.',
      'Recompilação antecipada de jogos em disco com runtime nativo compartilhado.',
    ),
    summary: both(
      'Translates Emotion Engine code to C++20 ahead of time with a pinned, patched PS2Recomp and links it with a shared runtime: kernel/IOP HLE, paraLLEl-GS on Vulkan, its own VU0/VU1 core with an offline VU recompiler, SPU2 and IPU. Three commercial games run with picture, sound and controller input; compatibility is still narrow.',
      'Traduz antecipadamente o código do Emotion Engine para C++20 com um PS2Recomp fixado e com patches, e o liga a um runtime compartilhado: HLE de kernel/IOP, paraLLEl-GS no Vulkan, núcleo VU0/VU1 próprio com recompilador VU offline, SPU2 e IPU. Três jogos comerciais rodam com imagem, som e controle; a compatibilidade ainda é restrita.',
    ),
    reached: both(
      'Eight games at the console’s speed on main, such as God of War, Black and Shadow of the Colossus',
      'Oito jogos na velocidade do console na main, como God of War, Black e Shadow of the Colossus',
    ),
    tech: both('EE AOT · PS2Recomp · paraLLEl-GS (Vulkan) · own VU recompiler', 'AOT do EE · PS2Recomp · paraLLEl-GS (Vulkan) · recompilador VU próprio'),
    status: { label: both('Experimental · alpha release', 'Experimental · release alpha'), tone: 'release' },
    stage: {
      release: { en: '0.15.1-alpha.1 (28 Dec) has packages for Windows, Linux and macOS on x64 and ARM64 and brings its own Python, CMake and Ninja. It is the first release with the project’s own VU recompiler. Games were tested in development builds on Windows x64; no game test with this package is documented.', pt: 'A 0.15.1-alpha.1 (28/12) traz pacotes para Windows, Linux e macOS em x64 e ARM64, já com Python, CMake e Ninja. É a primeira release com o recompilador VU do próprio projeto. Os jogos foram testados em builds de desenvolvimento no Windows x64; não há teste de jogo documentado com este pacote.' },
      main: { en: 'On 30 Dec, eight prepared games held 59 to 60 fields per second in play, which is the console’s own speed: Black, God Hand, God of War, Killzone, The Simpsons: Hit & Run, Super Bust-A-Move, Shadow of the Colossus and the start of SWAT: Global Strike Team. The computer was otherwise idle and the input was scripted. Short drops remain while games start and load, and SWAT’s shootouts, slower before, were not measured again. The original Browser completes first-boot setup and opens a memory card.', pt: 'Em 30/12, oito jogos preparados mantiveram 59 a 60 campos por segundo em jogo, que é a velocidade do próprio console: Black, God Hand, God of War, Killzone, The Simpsons: Hit & Run, Super Bust-A-Move, Shadow of the Colossus e o começo de SWAT: Global Strike Team. O computador estava livre, e a entrada era roteirizada. Ainda há quedas curtas ao iniciar e carregar, e os tiroteios do SWAT, antes mais lentos, não foram medidos de novo. O Browser original conclui a configuração inicial e abre um memory card.' },
      research: { en: 'Full campaigns and broad compatibility, VU1 without interpreted pairs, D3D12/Metal, and platforms beyond Windows x64.', pt: 'Campanhas completas e compatibilidade ampla, VU1 sem pares interpretados, D3D12/Metal e plataformas além do Windows x64.' },
    },
    intro: [
      both(
        'The goal is to run the original PlayStation 2 games and BIOS/Browser on modern computers, following the x360-native model: the game’s code is translated statically (AOT) into native code, and the rest of the console is provided by a shared runtime with native HLE services. Each game goes through one generic pipeline (Import → Prepare → Play), not a per-game port: when a new title fails, the fix goes into the shared component.',
        'O objetivo é rodar os jogos e a BIOS/Browser originais do PlayStation 2 em computadores modernos, seguindo o modelo do x360-native: o código do jogo é traduzido estaticamente (AOT) para código nativo, e o resto do console é fornecido por um runtime compartilhado com serviços HLE nativos. Cada jogo passa por um único pipeline genérico (Importar → Preparar → Jogar), e não por um porte específico: quando um novo título falha, a correção vai para o componente compartilhado.',
      ),
      both(
        'It is experimental, but already running commercial games: God of War, Shadow of the Colossus and Super Bust-A-Move boot from the user’s own disc, are recompiled ahead of time and run natively with picture, sound and controller input. Compatibility is still narrow and speed varies by scene. The alpha is out for testing.',
        'É experimental, mas já roda jogos comerciais: God of War, Shadow of the Colossus e Super Bust-A-Move iniciam a partir do disco do próprio usuário, são recompilados antecipadamente e rodam nativamente com imagem, som e controle. A compatibilidade ainda é restrita e a velocidade varia por cena. A alpha já saiu para testes.',
      ),
    ],
    goals: [
      both('Original BIOS/Browser and games, with faithful GS, DMA, SPU2, controls and timing.', 'BIOS/Browser e jogos originais, com GS, DMA, SPU2, controles e temporização fiéis.'),
      both('Wider game coverage through fixes in shared components, with no per-game hacks or silent fallbacks.', 'Mais jogos compatíveis por meio de correções nos componentes compartilhados, sem hacks por jogo ou fallbacks silenciosos.'),
      both('More firmware revisions validated, and the full system → game → system cycle.', 'Mais revisões de firmware validadas e o ciclo completo sistema → jogo → sistema.'),
      both('A cross-platform launcher, D3D12/Metal graphics and a native VU1 path for ARM64.', 'Um launcher multiplataforma, gráficos em D3D12/Metal e um caminho nativo de VU1 para ARM64.'),
      both('Performance-first, correctness-preserving: optimize the measured bottleneck without dropping effects or changing game logic, physics or timing.', 'Desempenho em primeiro lugar, sem sacrificar a correção: otimizar o gargalo medido sem remover efeitos nem alterar lógica, física ou temporização do jogo.'),
    ],
    pipeline: [
      {
        title: both('Prepare from your disc', 'Preparação a partir do seu disco'),
        body: both('ps2n prepare reads a legally obtained disc, verifies the BIOS/NVM revision, extracts the boot ELF and the overlay modules it can find, and analyzes reachable code.', 'O ps2n prepare lê um disco obtido legalmente, verifica a revisão da BIOS/NVM, extrai o ELF de boot e os módulos overlay que encontrar e analisa o código alcançável.'),
      },
      {
        title: both('Translate EE code to C++20', 'Tradução do código EE para C++20'),
        body: both('PS2Recomp translates the EE code; the project’s patches and generic analysis cover delay slots, jump tables, relocatable modules and VU0 macro instructions.', 'O PS2Recomp traduz o código do EE; os patches e a análise genérica do projeto cobrem delay slots, tabelas de salto, módulos realocáveis e instruções macro da VU0.'),
      },
      {
        title: both('One native executable per game', 'Um executável nativo por jogo'),
        body: both('The generated code is compiled and linked with the shared runtime: kernel/IOP HLE, GS, VU1, SPU2, IPU and devices.', 'O código gerado é compilado e ligado ao runtime compartilhado: HLE de kernel/IOP, GS, VU1, SPU2, IPU e dispositivos.'),
      },
      {
        title: both('Nothing skipped silently', 'Nada é pulado em silêncio'),
        body: both('While playing, code the first build did not see is reported, added as an entry point and recompiled automatically.', 'Durante o jogo, código que o primeiro build não viu é informado, adicionado como ponto de entrada e recompilado automaticamente.'),
      },
    ],
    matrix: [
      {
        area: both('EE (R5900)', 'EE (R5900)'),
        done: both('PS2Recomp static recompilation with ~170 versioned patches; code the game loads or relinks itself is captured and prepared as native modules', 'Recompilação estática pelo PS2Recomp com ~170 patches versionados; código que o jogo carrega ou religa por conta própria é capturado e preparado como módulos nativos'),
        next: both('Wider game coverage; ps2autotests output for ELFs started without a disc', 'Mais jogos cobertos; saída do ps2autotests para ELFs iniciados sem disco'),
      },
      {
        area: both('VU0 / VU1', 'VU0 / VU1'),
        done: both('On main since 13–14 Dec: own VU0/VU1 core and ps2xVu, an offline recompiler that turns a game’s microprograms into C++ with SSE (x64) and NEON (ARM64) kernels; the PCSX2 microVU JIT was removed. Offline discovery now finds Killzone’s VU1 routines: 0 → 7.4 M compiled pairs in a cold 100-second session, 6.3% still interpreted', 'Na main desde 13–14/12: núcleo VU0/VU1 próprio e o ps2xVu, um recompilador offline que transforma os microprogramas do jogo em C++ com kernels SSE (x64) e NEON (ARM64); o JIT microVU do PCSX2 foi removido. A descoberta offline agora encontra as rotinas de VU1 do Killzone: 0 → 7,4 M de pares compilados numa sessão fria de 100 segundos, 6,3% ainda interpretados'),
        next: both('The remaining interpreted pairs', 'Os pares que ainda são interpretados'),
      },
      {
        area: both('Graphics', 'Gráficos'),
        done: both('paraLLEl-GS on Vulkan (Fidelity and Enhanced modes), GS on its own thread, PATH1/2/3 and IPU video', 'paraLLEl-GS no Vulkan (modos Fidelity e Enhanced), GS em thread própria, PATH1/2/3 e vídeo IPU'),
        next: both('D3D12/Metal; per-scene speed tuning', 'D3D12/Metal; ajuste de velocidade por cena'),
      },
      {
        area: both('IOP, sound and devices', 'IOP, som e dispositivos'),
        done: both('ps2xIOP with HLE and original disc modules, PCSX2 SPU2 at 48 kHz, CDVD/DVD-9, shared memory cards, IPU', 'ps2xIOP com HLE e módulos originais do disco, SPU2 do PCSX2 a 48 kHz, CDVD/DVD-9, memory cards compartilhados, IPU'),
        next: both('More IOP services; audio and save certification', 'Mais serviços do IOP; certificação de áudio e saves'),
      },
      {
        area: both('Input', 'Entrada'),
        done: both('DualShock 2 through SDL3 (buttons, sticks, analog pressure, rumble, hotplug), keyboard fallback', 'DualShock 2 via SDL3 (botões, analógicos, pressão analógica, vibração, hotplug), teclado como alternativa'),
        next: both('Remapping in the launcher', 'Remapeamento no launcher'),
      },
      {
        area: both('BIOS / Browser', 'BIOS / Browser'),
        done: both('Original OSDSYS prepared from the ROM alone, with no learning boot, and started in the same runtime. USA 2.00 (SCPH-70012) completed first-boot setup and, on a second boot, opened memory card 1 and returned to the menu (19 Dec); Browser VU1 now compiled offline (20 Dec)', 'OSDSYS original preparado só a partir da ROM, sem boot de aprendizado, e iniciado no mesmo runtime. A USA 2.00 (SCPH-70012) concluiu a configuração inicial e, num segundo boot, abriu o memory card 1 e voltou ao menu (19/12); o VU1 do Browser agora é compilado offline (20/12)'),
        next: both('Card formatting, other BIOS revisions and the system → game → system cycle', 'Formatação de cartão, outras revisões de BIOS e o ciclo sistema → jogo → sistema'),
      },
      {
        area: both('Build toolchain', 'Ferramentas de build'),
        done: both('Since 21 Dec, main uses one compiler, the same as x360-native: pinned LLVM 23.1.7 clang/clang++ and lld on Windows and Linux, Apple clang on macOS; MSVC and clang-cl were removed. The 16 Dec clang-cl switch had cut preparation of six games from 87 to 58 minutes', 'Desde 21/12, a main usa um só compilador, o mesmo do x360-native: clang/clang++ e lld do LLVM 23.1.7 fixado no Windows e no Linux, Apple clang no macOS; MSVC e clang-cl foram removidos. A troca para clang-cl em 16/12 tinha reduzido a preparação de seis jogos de 87 para 58 minutos'),
        next: both('Build time and in-game FPS not yet compared on the new compiler; only Windows x64 validated locally, other targets in CI', 'Tempo de build e FPS em jogo ainda não comparados no novo compilador; só o Windows x64 validado localmente, os outros alvos na CI'),
      },
    ],
    highlights: [
      { date: '2026-12-30', text: both('On main, eight prepared games held 59 to 60 fields per second in play, with the computer otherwise idle.', 'Na main, oito jogos preparados mantiveram 59 a 60 campos por segundo em jogo, com o computador livre.') },
      { date: '2026-12-28', text: both('On main, God Hand reaches gameplay, and Black’s first mission is back to about 30 fps from a savestate.', 'Na main, God Hand chega ao gameplay, e a primeira missão do Black voltou a cerca de 30 fps a partir de um savestate.') },
      { date: '2026-12-28', text: both('0.15.1-alpha.1 for six systems. The launcher sets up the missing tools on Windows, Ubuntu 24.04 and macOS.', '0.15.1-alpha.1 para seis sistemas. O launcher configura as ferramentas que faltam no Windows, no Ubuntu 24.04 e no macOS.') },
      { date: '2026-12-22', text: both('VU and EE float arithmetic now matches measurements from real consoles; 21 of 22 ps2autotests programs give the console’s result. The exact path is slower for now: Black’s first mission fell from 28.5 to 15 fps.', 'A aritmética de ponto flutuante da VU e do EE agora bate com medidas de consoles reais; 21 de 22 programas do ps2autotests dão o resultado do console. O caminho exato está mais lento por enquanto: a primeira missão do Black caiu de 28,5 para 15 fps.') },
      { date: '2026-12-21', text: both('One compiler on every target, as in x360-native: pinned LLVM 23.1.7 clang (Apple clang on macOS). MSVC and clang-cl are gone; build time and FPS on it are not measured yet.', 'Um só compilador em todos os alvos, como no x360-native: clang do LLVM 23.1.7 fixado (Apple clang no macOS). MSVC e clang-cl saíram; tempo de build e FPS com ele ainda não foram medidos.') },
      { date: '2026-12-19', text: both('The original Browser, prepared from the USA 2.00 ROM with new virtual NVM, completed first-boot setup; a second boot opened memory card 1 and returned to the menu. Card formatting is not validated.', 'O Browser original, preparado a partir da ROM USA 2.00 com NVM virtual nova, concluiu a configuração inicial; um segundo boot abriu o memory card 1 e voltou ao menu. A formatação de cartão não foi validada.') },
      { date: '2026-12-16', text: both('clang-cl becomes the default Windows x64 compiler: preparing six games fell from 87 to 58 minutes with the same generated code. A build-time gain, not an FPS figure.', 'O clang-cl passa a ser o compilador padrão no Windows x64: preparar seis jogos caiu de 87 para 58 minutos com o mesmo código gerado. É um ganho de tempo de build, não de FPS.') },
      { date: '2026-12-15', text: both('Offline VU discovery reads only the original files: Killzone’s VU1 goes from 0 to 7.4 M compiled pairs in a cold 100-second session, with 6.3% still interpreted.', 'A descoberta offline de VU lê só os arquivos originais: o VU1 do Killzone vai de 0 para 7,4 M de pares compilados numa sessão fria de 100 segundos, com 6,3% ainda interpretados.') },
      {
        date: '2026-12-14',
        text: both('The PCSX2 microVU JIT is gone. VU0 and VU1 now run on the project’s own core, and ps2xVu compiles the microprograms a game uses offline into C++; 25,000 random programs are checked against a cycle-stepped reference. In Black’s first mission, loaded from savestates, a day of tuning took the game from about 10 to 29 fps, close to its 30 fps cap.', 'O JIT microVU do PCSX2 saiu. A VU0 e a VU1 agora rodam num núcleo próprio do projeto, e o ps2xVu compila offline para C++ as microprogramas que o jogo usa; 25.000 programas aleatórios são conferidos contra uma referência ciclo a ciclo. Na primeira missão do Black, carregada de savestates, um dia de otimização levou o jogo de cerca de 10 para 29 fps, perto do limite de 30 fps dele.'),
      },
      {
        date: '2026-12-09',
        text: both('SPR interleave DMA, MFIFO drains on the VIF1/VU1 thread and EE VBlank at the NTSC field rate. Killzone runs below original speed and stays outside the verified set.', 'DMA intercalado da SPR, drenagem do MFIFO na thread VIF1/VU1 e VBlank do EE na taxa de campo NTSC. Killzone roda abaixo da velocidade original e continua fora do conjunto verificado.'),
      },
      {
        date: '2026-12-08',
        text: both('First alpha published as 0.1.0-alpha.2, with packages for Windows, Linux and macOS on x64 and ARM64. On Windows the launcher checks for the C++ build tools and can start Microsoft’s installer. Hardware validation: Windows 11 x64 with an RTX 4070.', 'Primeira alpha publicada como 0.1.0-alpha.2, com pacotes para Windows, Linux e macOS em x64 e ARM64. No Windows o launcher verifica as ferramentas de build C++ e pode abrir o instalador da Microsoft. Validação em hardware: Windows 11 x64 com RTX 4070.'),
      },
      {
        date: '2026-12-06',
        text: both('The desktop launcher starts the original Browser and games with shared console state, supports persistent virtual NVM for verified profiles and fetches missing covers by disc serial.', 'O launcher de desktop inicia o Browser original e os jogos com estado de console compartilhado, suporta NVM virtual persistente para perfis verificados e busca capas ausentes pelo serial do disco.'),
      },
      {
        date: '2026-12-05',
        text: both('VU0 execution and GS replay regressions integrated; the VIF1/VU1 worker and GS output now run on their own thread by default.', 'Execução da VU0 e regressões de replay do GS integradas; o worker VIF1/VU1 e a saída do GS agora rodam em thread própria por padrão.'),
      },
      {
        date: '2026-12-02',
        text: both('Shadow of the Colossus reaches gameplay, including the overlay modules the game links itself; VU0 macro fixes removed the rendering artifacts.', 'Shadow of the Colossus chega ao gameplay, incluindo os módulos overlay que o próprio jogo liga; correções nas macros da VU0 removeram os artefatos de renderização.'),
      },
      {
        date: '2026-12-02',
        text: both('God of War: menu, opening and the ship level playable, close to 60 VBlank/s in most scenes on an RTX 4070. Super Bust-A-Move runs title, menus and matches at full speed.', 'God of War: menu, abertura e a fase do navio jogáveis, perto de 60 VBlank/s na maioria das cenas em uma RTX 4070. Super Bust-A-Move roda título, menus e partidas em velocidade total.'),
      },
      {
        date: '2026-11-30',
        text: both('VU1 moved to the PCSX2 microVU and graphics to paraLLEl-GS, with GS commands queued off the EE thread.', 'A VU1 passou para o microVU do PCSX2 e os gráficos para o paraLLEl-GS, com os comandos do GS enfileirados fora da thread do EE.'),
      },
    ],
    platforms: [
      { name: 'Windows x64', state: 'evidence', note: both('Games running from native builds (Fidelity mode)', 'Jogos rodando a partir de builds nativos (modo Fidelity)') },
      { name: 'Windows ARM64', state: 'package' },
      { name: 'Linux x64 / Steam Deck', state: 'package' },
      { name: 'Linux ARM64', state: 'package' },
      { name: 'macOS Apple Silicon', state: 'package' },
      { name: 'macOS Intel', state: 'package' },
    ],
    shots: [
      {
        id: 'god-of-war-gameplay',
        kind: 'capture',
        title: both('God of War', 'God of War'),
        caption: both('First fight on the ship.', 'Primeiro combate no navio.'),
      },
      {
        id: 'browser',
        kind: 'capture',
        title: both('PS2 Browser', 'Navegador do PS2'),
        caption: both('Memory Card manager.', 'Gerenciador de cartões de memória.'),
      },
    ],
    videos: [],
    bannerAlt: both('Official ps2-native banner: concept art of MIPS code flowing through AOT recompilation into native instructions.', 'Banner oficial do ps2-native: arte conceitual de código MIPS passando pela recompilação AOT até instruções nativas.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Project status', 'Status do projeto'), path: 'blob/main/STATUS.md' },
      { label: both('Architecture', 'Arquitetura'), path: 'blob/main/docs/ARCHITECTURE.md' },
      { label: both('Next engineering task', 'Próxima tarefa de engenharia'), path: 'blob/main/docs/NEXT-TASK.md' },
      { label: both('Launcher', 'Launcher'), path: 'blob/main/docs/LAUNCHER.md' },
      { label: both('Licensing decisions', 'Decisões de licenciamento'), path: 'blob/main/docs/LICENSE-DECISION.md' },
      { label: both('Documentation index', 'Índice da documentação'), path: 'blob/main/docs/README.md' },
    ],
    contributing: 'blob/main/CONTRIBUTING.md',
    license: both(
      'Original ps2-native code is BSD-3-Clause. The directly compiled PS2Recomp HLE kernel, and the PCSX2 SPU2 component compiled into the games (plus microVU in 0.1.0-alpha.2), are GPL-3.0, so combined binaries must comply with GPL-3.0, including corresponding source.',
      'O código original do ps2-native é BSD-3-Clause. O kernel HLE do PS2Recomp, compilado diretamente, e o componente SPU2 do PCSX2 compilado nos jogos (mais o microVU, na 0.1.0-alpha.2) são GPL-3.0; por isso binários combinados precisam cumprir a GPL-3.0, incluindo o código-fonte correspondente.',
    ),
    credits: both(
      'Built on PS2Recomp by ran-j, paraLLEl-GS by Arntzen Software, and the SPU2 component of PCSX2 (microVU was used until 13 Dec 2026). Missing covers come from xlenore/ps2-covers and are never bundled.',
      'Construído sobre o PS2Recomp, de ran-j, o paraLLEl-GS, da Arntzen Software, e o componente SPU2 do PCSX2 (o microVU foi usado até 13/12/2026). Capas ausentes vêm do xlenore/ps2-covers e nunca são incluídas no projeto.',
    ),
  },

  {
    slug: 'xone-native',
    name: 'xone-native',
    console: 'Xbox One',
    maker: 'Microsoft',
    year: 2013,
    silicon: 'AMD Jaguar x86-64 · HostOS / SystemOS / GameOS',
    isa: 'x86-64',
    accent: '#3ee8a3',
    accentSoft: '#0f6b4c',
    tagline: both(
      'Runs x86-64 titles directly, started from the console’s original dashboard.',
      'Executa títulos x86-64 diretamente, iniciados pela dashboard original do console.',
    ),
    summary: both(
      'The retail Xbox One dashboard, Guide and Settings run on Windows x64 from console files you extracted yourself, and start ERA titles through a compatibility layer. With the title’s own graphics driver, now the default, Forza Horizon 2 drives at close to its 30 FPS limit on an RTX 4070. Accounts, network and store do not work. The first technical preview is out for Windows 11 x64.',
      'A dashboard, o Guide e as Configurações originais do Xbox One rodam no Windows x64 a partir de arquivos do console extraídos por você e iniciam títulos ERA por uma camada de compatibilidade. Com o driver gráfico do próprio jogo, agora o padrão, Forza Horizon 2 dirige perto do limite de 30 FPS dele numa RTX 4070. Contas, rede e loja não funcionam. A primeira prévia técnica saiu para Windows 11 x64.',
    ),
    reached: both(
      'Original dashboard → Forza Horizon 2 or Sonic Mania → back; Forza Horizon 2 driving at about 30 FPS',
      'Dashboard original → Forza Horizon 2 ou Sonic Mania → volta; direção em Forza Horizon 2 a cerca de 30 FPS',
    ),
    tech: both('x86-64 ERA runtime · KernelX / WinRT · D3D11.X → D3D12', 'Runtime ERA x86-64 · KernelX / WinRT · D3D11.X → D3D12'),
    status: { label: both('Experimental · technical preview', 'Experimental · prévia técnica'), tone: 'release' },
    stage: {
      release: { en: '0.94.0-preview.1 (28 Dec), the first release, is for Windows 11 x64. It has the launcher, profiles, the game list and the tools that prepare the original dashboard, with Python included. It does not certify gameplay, sound or a complete SystemOS boot. The results below come from development builds, and no game test with this package is documented.', pt: 'A 0.94.0-preview.1 (28/12), primeira release, é para Windows 11 x64. Traz o launcher, os perfis, a lista de jogos e as ferramentas que preparam a dashboard original, com o Python incluído. Ela não certifica gameplay, som nem um boot completo do SystemOS. Os resultados abaixo vêm de builds de desenvolvimento, e não há teste de jogo documentado com este pacote.' },
      main: { en: 'Dashboard 2111.0.2109.24002 opens on Windows in about 3 seconds, starts Sonic Mania and Forza Horizon 2 and resumes the same session. The console’s own Guide opens over the dashboard or a running title. Titles use the original graphics driver of their own package by default since 27 Dec. With it, Forza Horizon 2 on autopilot drove for 60 seconds at 30 FPS, and a 10-minute session kept stable memory and unbroken sound. Entering the road scene still pauses for 0.44 seconds, and another heavy program on the graphics card lowers it to about 20 FPS.', pt: 'A dashboard 2111.0.2109.24002 abre no Windows em cerca de 3 segundos, inicia Sonic Mania e Forza Horizon 2 e retoma a mesma sessão. O Guide do próprio console abre sobre a dashboard ou sobre um jogo em execução. Desde 27/12, os jogos usam por padrão o driver gráfico original do próprio pacote. Com ele, Forza Horizon 2 no piloto automático dirigiu por 60 segundos a 30 FPS, e uma sessão de 10 minutos manteve memória estável e som sem interrupção. A entrada na cena da estrada ainda para por 0,44 segundo, e outro programa pesado na placa de vídeo baixa o jogo para cerca de 20 FPS.' },
      research: { en: 'The original SystemOS boot, accounts, network and store. Long sessions, play with a physical controller, more titles, several Guide and Settings pages, and any system other than Windows 11 x64.', pt: 'O boot original do SystemOS, contas, rede e loja. Sessões longas, jogo com controle físico, mais títulos, várias páginas do Guide e das Configurações e qualquer sistema além do Windows 11 x64.' },
    },
    intro: [
      both(
        'Xbox One software targets x86-64, but its original environment consists of separate HostOS, SystemOS and GameOS/ERA components, with Xbox-specific virtualization, services, devices, graphics interfaces and security. Matching the CPU architecture alone does not make its executables ordinary desktop programs.',
        'O software do Xbox One tem como alvo x86-64, mas seu ambiente original é formado por componentes separados (HostOS, SystemOS e GameOS/ERA), com virtualização, serviços, dispositivos, interfaces gráficas e segurança próprios do Xbox. Ter a mesma arquitetura de CPU não transforma seus executáveis em programas de desktop comuns.',
      ),
      both(
        'The preferred strategy is direct x86-64 execution where technically demonstrated, with a modular compatibility layer for Xbox services, and a VM-based or hybrid SystemOS path only when real dependencies require it. This is not a port of x360-native’s PowerPC AOT architecture.',
        'A estratégia preferida é a execução direta de x86-64 onde isso estiver tecnicamente demonstrado, com uma camada modular de compatibilidade para os serviços do Xbox, e um caminho de SystemOS via VM ou híbrido somente quando dependências reais exigirem. Isto não é um porte da arquitetura AOT de PowerPC do x360-native.',
      ),
    ],
    goals: [
      both('Boot the original SystemOS; today its dashboard starts directly on Windows.', 'Iniciar o SystemOS original; hoje a dashboard dele abre direto no Windows.'),
      both('The remaining Guide and Settings pages, checked with a physical controller.', 'As páginas restantes do Guide e das Configurações, conferidas com controle físico.'),
      both('Longer game sessions and more titles started from the original dashboard.', 'Sessões de jogo mais longas e mais títulos iniciados pela dashboard original.'),
      both('GameOS/ERA execution through verified KernelX, Xbox WinRT, graphics, audio and input contracts.', 'Execução GameOS/ERA por contratos verificados de KernelX, Xbox WinRT, gráficos, áudio e entrada.'),
      both('Two graphics directions: Xbox (original fidelity) and Native (measured PC enhancements).', 'Duas direções gráficas: Xbox (fidelidade original) e Native (melhorias medidas para PC).'),
    ],
    pipeline: [
      {
        title: both('Inventory and version profiles', 'Inventário e perfis de versão'),
        body: both('Original modules and assets must match their SystemOS revision, provenance and SHA-256 hashes. No cross-version fallback.', 'Módulos e assets originais precisam corresponder à revisão do SystemOS, à procedência e aos hashes SHA-256. Sem fallback entre versões.'),
      },
      {
        title: both('GameOS / ERA session', 'Sessão GameOS / ERA'),
        body: both('An x86-64 loader runs the original title code with the libraries of its own package, such as kernelx and the C runtime, over a compatibility layer.', 'Um loader x86-64 executa o código original do título com as bibliotecas do próprio pacote dele, como o kernelx e o runtime C, sobre uma camada de compatibilidade.'),
      },
      {
        title: both('Graphics translation', 'Tradução gráfica'),
        body: both('The title’s own graphics driver runs unchanged and produces commands for the Xbox GPU, which are translated to Direct3D 12. Packages without a verified driver use an older path that translates part of D3D11.X.', 'O driver gráfico do próprio título roda sem alteração e produz comandos para a GPU do Xbox, que são traduzidos para Direct3D 12. Pacotes sem um driver verificado usam um caminho anterior, que traduz parte do D3D11.X.'),
      },
      {
        title: both('Session supervisor', 'Supervisor de sessão'),
        body: both('Original dashboard → title → Guide → return, in one session. Many system classes are answered by the project instead of the SystemOS.', 'Dashboard original → título → Guide → retorno, numa só sessão. Muitas classes do sistema são respondidas pelo projeto, e não pelo SystemOS.'),
      },
    ],
    matrix: [
      {
        area: both('GameOS / ERA / graphics', 'GameOS / ERA / gráficos'),
        done: both('Sonic Mania: Green Hill at 1920×1080, 59.00 FPS average from 10 to 80 s (13 Dec, older graphics path). Forza Horizon 2 with the original driver, on autopilot: 60 s of driving at 30 FPS (27 Dec, one run). The older path measured 2.7 FPS in a short driving sample', 'Sonic Mania: Green Hill em 1920×1080, média de 59,00 FPS entre 10 e 80 s (13/12, caminho gráfico anterior). Forza Horizon 2 com o driver original, no piloto automático: 60 s de direção a 30 FPS (27/12, uma execução). O caminho anterior mediu 2,7 FPS numa amostra curta de direção'),
        next: both('Isolated stutters, pauses of up to 0.37 s while the opening loads and 0.44 s before the road, long sessions and other titles', 'Engasgos isolados, pausas de até 0,37 s enquanto a abertura carrega e de 0,44 s antes da estrada, sessões longas e outros títulos'),
      },
      {
        area: both('Launcher', 'Launcher'),
        done: both('A window to add games, choose the profile, prepare the original dashboard, choose the graphics driver and start a title through the dashboard. It replaced the recreated dashboard, which was removed on 22 Dec', 'Uma janela para adicionar jogos, escolher o perfil, preparar a dashboard original, escolher o driver gráfico e iniciar um jogo por ela. Substituiu a dashboard recriada, removida em 22/12'),
        next: both('A physical controller in the launcher', 'Controle físico no launcher'),
      },
      {
        area: both('SystemOS / original dashboard', 'SystemOS / dashboard original'),
        done: both('Retail dashboard, Guide and Settings run from your own console files, verified by hash. Launching a title, Home, resuming it and Alt+Tab passed with a keyboard and a simulated Xbox button', 'A dashboard, o Guide e as Configurações originais rodam a partir dos arquivos do seu console, verificados por hash. Iniciar um jogo, Home, retomar e Alt+Tab passaram com teclado e um botão Xbox simulado'),
        next: both('SystemOS boot; accounts, network and store; profile, power and social pages; the on-screen keyboard', 'Boot do SystemOS; contas, rede e loja; páginas de perfil, energia e sociais; o teclado virtual'),
      },
      {
        area: both('XVD inspection', 'Inspeção de XVD'),
        done: both('Recognizes the header at 0x200 and reports structural metadata', 'Reconhece o cabeçalho em 0x200 e informa metadados estruturais'),
        next: both('Signature verification, readable payload, decryption, SystemOS boot', 'Verificação de assinatura, payload legível, descriptografia, boot do SystemOS'),
      },
      {
        area: both('PE32+ x64 inspection', 'Inspeção de PE32+ x64'),
        done: both('Image properties, DLL imports, imported symbols and static TLS validation', 'Propriedades da imagem, imports de DLL, símbolos importados e validação de TLS estático'),
        next: both('Xbox-specific provenance, NT/WinRT activation', 'Procedência específica do Xbox, ativação NT/WinRT'),
      },
    ],
    highlights: [
      { date: '2026-12-28', text: both('First release: technical preview 0.94.0-preview.1 for Windows 11 x64.', 'Primeira release: prévia técnica 0.94.0-preview.1 para Windows 11 x64.') },
      { date: '2026-12-27', text: both('Loading pauses in Forza Horizon 2 were cut by about half, and titles now use their own graphics driver by default.', 'As pausas de carregamento em Forza Horizon 2 caíram cerca de metade, e os jogos agora usam por padrão o próprio driver gráfico.') },
      { date: '2026-12-25', text: both('Forza Horizon 2 drives at 29.8 to 30 FPS on the original driver after fixes to saves and graphics memory. A management launcher was added the day before.', 'Forza Horizon 2 dirige a 29,8 a 30 FPS no driver original depois de correções nos saves e na memória gráfica. No dia anterior entrou um launcher de gerenciamento.') },
      { date: '2026-12-23', text: both('The original Settings application opens. Titles can run on the graphics driver of their own package.', 'O aplicativo original de Configurações abre. Os jogos podem rodar com o driver gráfico do próprio pacote.') },
      { date: '2026-12-22', text: both('The console’s original dashboard and Guide run on Windows, and titles start from them. The dashboard drawn by the project was removed.', 'A dashboard e o Guide originais do console rodam no Windows, e os jogos iniciam por eles. A dashboard desenhada pelo projeto foi removida.') },
      {
        date: '2026-12-13',
        text: both('Sonic Mania ran 4,130 frames between 10 and 80 seconds at an average of 59 FPS, with Green Hill, characters and HUD on screen at 1920 × 1080. Controls, audio sync and simulation speed have not been checked against the original yet.', 'Sonic Mania rodou 4.130 quadros entre 10 e 80 segundos com média de 59 FPS, com Green Hill, personagens e HUD na tela em 1920 × 1080. Controles, sincronia de áudio e velocidade da simulação ainda não foram comparados com o original.'),
      },
      {
        date: '2026-12-13',
        text: both('Forza Horizon 2 drove through the city and a tunnel with HUD and route under synthetic input. The reworked graphics path measured 1.8–1.9 FPS against 1.6–1.7 before, in single sessions; the first target is 5 sustained FPS.', 'Forza Horizon 2 dirigiu pela cidade e por um túnel com HUD e rota, com entrada sintética. O caminho gráfico reorganizado mediu 1,8–1,9 FPS contra 1,6–1,7 antes, em sessões únicas; a primeira meta é 5 FPS sustentados.'),
      },
      {
        date: '2026-12-11',
        text: both('Writable-input leases approved and tried in a supervised Forza Horizon 2 run: budget fallbacks in the comparable section fell from 6,033 to 0. The machine was under load, so no FPS gain is claimed yet.', 'Leases de entradas graváveis aprovados e testados numa sessão supervisionada de Forza Horizon 2: os fallbacks de orçamento no trecho comparável caíram de 6.033 para 0. A máquina estava sob carga, então nenhum ganho de FPS é afirmado ainda.'),
      },
      {
        date: '2026-12-09',
        text: both('A supervised Forza Horizon 2 run measured heavy gameplay at 0.7–1.6 FPS, with 3–5 thousand draws per frame. Work now targets the cost of feeding GPU inputs.', 'Uma sessão supervisionada de Forza Horizon 2 mediu o gameplay pesado a 0,7–1,6 FPS, com 3 a 5 mil draws por frame. O trabalho agora mira o custo de alimentar as entradas da GPU.'),
      },
      {
        date: '2026-12-05',
        text: both('Optional graphics capture and replay on the ERA stream: a real Forza Horizon 2 segment of 23 commands and 82 objects replayed six times with exact native pixels and memory. A diagnostic, not a global FPS figure.', 'Captura e replay gráficos opcionais no stream ERA: um trecho real de Forza Horizon 2 com 23 comandos e 82 objetos foi reproduzido seis vezes com pixels nativos e memória exatos. É um diagnóstico, não um número global de FPS.'),
      },
      {
        date: '2026-12-05',
        text: both('SystemOS preparation: a dependency graph of eleven original components was mapped and audited. The profile is still blocked: no original SystemOS code has run.', 'Preparação do SystemOS: um grafo de dependências de onze componentes originais foi mapeado e auditado. O perfil continua bloqueado: nenhum código original do SystemOS foi executado.'),
      },
      {
        date: '2026-11-30',
        text: both('The local dashboard recreates the 2015 NXOE Home, Guide and library layout, with grouped Settings and LT/RT keyboard shortcuts. It remains a recreation, not the original SystemOS.', 'A dashboard local recria o layout de Home, Guide e biblioteca da NXOE de 2015, com Configurações agrupadas e atalhos de teclado para LT/RT. Continua sendo uma recriação, não o SystemOS original.'),
      },
      {
        date: '2026-11-16',
        text: both('Forza Horizon 2 reached its original title screen in the xone-era window on Windows x64. Gameplay is not certified.', 'Forza Horizon 2 chegou à tela de título original na janela do xone-era no Windows x64. O gameplay não é certificado.'),
      },
      {
        date: '2026-11-15',
        text: both('Sonic Mania 1.0.4.2 reached its original title screen, and the local dashboard launches a title, composes its Guide over it and returns to Home with shared profile and storage state.', 'Sonic Mania 1.0.4.2 chegou à tela de título original, e a dashboard local inicia um título, compõe o Guide sobre ele e retorna à Home com estado compartilhado de perfil e armazenamento.'),
      },
    ],
    platforms: [
      { name: 'Windows x64', state: 'evidence', note: both('Original dashboard and ERA titles; Windows 11', 'Dashboard original e títulos ERA; Windows 11') },
      { name: 'Windows / Linux / macOS host builds', state: 'ci', note: both('CI builds and tests; not runtime support', 'Build e testes em CI; não é suporte de runtime') },
      { name: 'Windows ARM64', state: 'planned' },
      { name: 'Linux x64 / Steam Deck', state: 'planned' },
      { name: 'Linux ARM64', state: 'planned' },
      { name: 'macOS Intel / Apple Silicon', state: 'planned' },
    ],
    shots: [
      {
        id: 'forza-horizon-2-coast',
        kind: 'capture',
        title: both('Forza Horizon 2', 'Forza Horizon 2'),
        caption: both('Driving along the coast.', 'Pilotagem na estrada costeira.'),
      },
      {
        id: 'sonic-mania-angel-island',
        kind: 'capture',
        title: both('Sonic Mania', 'Sonic Mania'),
        caption: both('Sonic and Tails on Angel Island.', 'Sonic e Tails em Angel Island.'),
      },
    ],
    videos: [],
    bannerAlt: both('Official xone-native banner: concept art of a console-to-PC transition through compatibility layers; not a system screenshot.', 'Banner oficial do xone-native: arte conceitual de uma transição do console para o PC por camadas de compatibilidade; não é uma captura do sistema.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Project status', 'Status do projeto'), path: 'blob/main/STATUS.md' },
      { label: both('M0 technical report', 'Relatório técnico M0'), path: 'blob/main/docs/M0.md' },
      { label: both('M1 status', 'Status do M1'), path: 'blob/main/docs/M1-STATUS.md' },
      { label: both('Next task and evidence', 'Próxima tarefa e evidências'), path: 'blob/main/docs/NEXT-TASK.md' },
      { label: both('Documentation index', 'Índice da documentação'), path: 'blob/main/docs/README.md' },
      { label: both('Security policy', 'Política de segurança'), path: 'blob/main/SECURITY.md' },
    ],
    contributing: 'blob/main/CONTRIBUTING.md',
    license: both(
      'Original xone-native code is BSD-3-Clause. Third-party components keep their own terms; none are vendored at this stage.',
      'O código original do xone-native é BSD-3-Clause. Componentes de terceiros mantêm seus próprios termos; nenhum está incluído no repositório nesta fase.',
    ),
    credits: both(
      'Informed by public research from Xbox One Research, WinDurango and Azimuth documentation. Their code is not copied; reuse would require technical and license review.',
      'Embasado em pesquisa pública do Xbox One Research, do WinDurango e da documentação do Azimuth. O código deles não é copiado; qualquer reúso exigiria revisão técnica e de licença.',
    ),
  },

  {
    slug: 'ps3-native',
    name: 'ps3-native',
    console: 'PlayStation 3',
    maker: 'Sony',
    year: 2006,
    silicon: 'Cell Broadband Engine (PPU + SPUs) · RSX',
    isa: 'CELL',
    accent: '#6e8bff',
    accentSoft: '#2a3a8f',
    tagline: both(
      'Windows preview with PPU and SPU recompilation via ps3recomp and RSX graphics on D3D12.',
      'Prévia para Windows com recompilação de PPU e SPU via ps3recomp e gráficos do RSX em D3D12.',
    ),
    summary: both(
      'Translates original PPU/SPU code ahead of time and runs the compiled native modules with ps3recomp’s compatibility runtime, LV2/HLE services and RSX graphics, with no JIT or interpreter fallback. The package for Windows x64 has verified profiles for Angry Birds Trilogy, which clears levels, and God of War I, which reaches controllable first-level combat at about 3 FPS. God of War: Ascension has progressed only in development builds.',
      'Traduz antecipadamente o código original de PPU/SPU e executa os módulos nativos compilados com o runtime de compatibilidade do ps3recomp, serviços LV2/HLE e gráficos RSX, sem JIT nem fallback para interpretador. O pacote para Windows x64 tem perfis verificados para Angry Birds Trilogy, que conclui fases, e God of War I, que chega ao combate controlável da primeira fase a cerca de 3 FPS. God of War: Ascension só avançou em builds de desenvolvimento.',
    ),
    reached: both(
      'Preview: Angry Birds Trilogy level cleared; God of War I combat at about 3 FPS',
      'Preview: fase de Angry Birds Trilogy concluída; combate de God of War I a cerca de 3 FPS',
    ),
    tech: both('PPU/SPU AOT · ps3recomp · RSX → D3D12 · Qt launcher', 'AOT PPU/SPU · ps3recomp · RSX → D3D12 · launcher Qt'),
    status: { label: both('Experimental · preview release', 'Experimental · release preview'), tone: 'release' },
    stage: {
      release: { en: '0.47.1-preview.1 (28 Dec) for Windows x64. The launcher offers to install the missing Microsoft tools, HDMI audio routing was corrected, and the Cell and RSX runtimes are newer. The documented game results come from the previous preview: Angry Birds Trilogy completed Classic 1-1 and kept its save across a restart, and God of War I reached controllable combat at about 3 FPS on an RTX 4070.', pt: '0.47.1-preview.1 (28/12) para Windows x64. O launcher oferece a instalação das ferramentas da Microsoft que faltarem, o roteamento do áudio HDMI foi corrigido, e os runtimes de Cell e RSX são mais novos. Os resultados documentados com jogos são do preview anterior: Angry Birds Trilogy concluiu a Classic 1-1 e manteve o save depois de reiniciar, e God of War I chegou ao combate controlável a cerca de 3 FPS numa RTX 4070.' },
      main: { en: 'The original 4.93 XMB opens as a development diagnostic in about 33 seconds: it finishes the cold boot, shows its wave, clock, categories, lists and settings, and plays its sound. It does not start titles. In God of War: Ascension, the opening fight runs and answers to the controller. One 30-second test on 31 Dec averaged 26 FPS, and shorter ones 21 to 24. A steady 30 is not reached yet, and what comes after the fight is not verified.', pt: 'A XMB 4.93 original abre como diagnóstico de desenvolvimento em cerca de 33 segundos: conclui a inicialização a frio, mostra a onda, o relógio, as categorias, as listas e os ajustes, e toca o som. Ela não inicia jogos. Em God of War: Ascension, a luta de abertura roda e responde ao controle. Um teste de 30 segundos em 31/12 teve média de 26 FPS, e outros mais curtos, de 21 a 24. Os 30 constantes ainda não foram alcançados, e o que vem depois da luta não foi verificado.' },
      research: { en: 'Starting a game from the original XMB and returning to it, full campaigns, audio fidelity and game evidence outside Windows.', pt: 'Iniciar um jogo pela XMB original e voltar para ela, campanhas completas, fidelidade de áudio e evidência com jogos fora do Windows.' },
    },
    intro: [
      both(
        'ps3-native translates original PPU/SPU code ahead of time (AOT) and executes compiled native modules with the compatibility runtime, LV2/HLE services and RSX graphics from ps3recomp, by Ned Heller / sp00nznet. Guest execution has no JIT or instruction-interpreter fallback.',
        'O ps3-native traduz antecipadamente (AOT) o código PPU/SPU original e executa módulos nativos compilados com o runtime de compatibilidade, os serviços LV2/HLE e os gráficos RSX do ps3recomp, de Ned Heller / sp00nznet. A execução do código convidado não tem fallback para JIT nem para interpretador de instruções.',
      ),
      both(
        'It follows the seven shared boundaries of x360-native, ps2-native and xone-native. The original VSH/XMB → game → VSH/XMB lifecycle remains the goal; the management launcher handles content and preparation and does not imitate the XMB.',
        'Ele segue as sete fronteiras compartilhadas do x360-native, do ps2-native e do xone-native. O ciclo original VSH/XMB → jogo → VSH/XMB continua sendo o objetivo; o launcher de gerenciamento cuida do conteúdo e da preparação e não imita o XMB.',
      ),
    ],
    goals: [
      both('Start a game from the original XMB and return to it.', 'Iniciar um jogo pela XMB original e voltar para ela.'),
      both('Broader compatibility (full campaigns and more titles) through shared fixes with reusable regressions.', 'Compatibilidade mais ampla (campanhas completas e mais títulos) com correções compartilhadas e regressões reutilizáveis.'),
      both('Audio fidelity and physical-controller validation.', 'Validação de fidelidade de áudio e de controles físicos.'),
      both('Runtime evidence on Linux, macOS, ARM64 and Steam Deck.', 'Evidência de runtime no Linux, macOS, ARM64 e Steam Deck.'),
      both('Clear separation of fixtures, GPU tests, original boot and gameplay evidence.', 'Separação clara entre fixtures, testes de GPU, boot original e evidências de gameplay.'),
    ],
    pipeline: [
      {
        title: both('Inspect and import', 'Inspeção e importação'),
        body: both('inspect inventories your content; import records it in the local catalog, referencing existing paths without copying game trees.', 'O inspect faz o inventário do seu conteúdo; o import o registra no catálogo local, referenciando os caminhos existentes sem copiar as árvores dos jogos.'),
      },
      {
        title: both('Prepare PPU and SPU code', 'Preparação de código PPU e SPU'),
        body: both('prepare generates the AOT artifacts through ps3recomp. Games also need their original firmware dependencies prepared locally.', 'O prepare gera os artefatos AOT pelo ps3recomp. Os jogos também precisam das dependências originais de firmware preparadas localmente.'),
      },
      {
        title: both('Hash-bound native run', 'Execução nativa vinculada a hashes'),
        body: both('run requires a compiled native module bound to the exact input hashes. Unsupported operations stop explicitly.', 'O run exige um módulo nativo compilado vinculado aos hashes exatos das entradas. Operações não suportadas param explicitamente.'),
      },
      {
        title: both('Original firmware files', 'Arquivos originais do firmware'),
        body: both('With --bind-native --dev-flash, extracted firmware files are bound by hash and mounted read-only at /dev_flash.', 'Com --bind-native --dev-flash, os arquivos extraídos do firmware são vinculados por hash e montados somente leitura em /dev_flash.'),
      },
    ],
    matrix: [
      {
        area: both('Angry Birds Trilogy', 'Angry Birds Trilogy'),
        done: both('Title/menu, Classic 1-1 completed (28,220 points in the package test), Classic 1-2 loaded, a save that survives a restart and offline trophy progress', 'Título/menu, Classic 1-1 concluída (28.220 pontos no teste do pacote), Classic 1-2 carregada, um save que sobrevive a um reinício e progresso offline de troféus'),
        next: both('Full campaign, broad compatibility and audio fidelity validation', 'Campanha completa, compatibilidade ampla e validação de fidelidade de áudio'),
      },
      {
        area: both('God of War', 'God of War'),
        done: both('God of War I: menus, the MPEG-2 opening cinematic through AOT SPU decoding, and controllable first-level combat in the normal RSX profile with native 2× MSAA', 'God of War I: menus, a cinemática MPEG-2 de abertura por decodificação AOT de SPU e o combate controlável da primeira fase no perfil RSX normal com MSAA 2× nativo'),
        next: both('Frame rate: about 3 FPS in combat with the package (lows of 1 FPS) and 4.5 FPS average in a frame-timed development run, against the original 30', 'Taxa de quadros: cerca de 3 FPS em combate com o pacote (mínimas de 1 FPS) e média de 4,5 FPS numa execução de desenvolvimento cronometrada, contra os 30 originais'),
      },
      {
        area: both('God of War: Ascension', 'God of War: Ascension'),
        done: both('Development builds only, not in the preview: the opening fight runs and answers to the controller, at 21 to 26 FPS in short tests', 'Só em builds de desenvolvimento, fora do preview: a luta de abertura roda e responde ao controle, a 21 a 26 FPS em testes curtos'),
        next: both('Speed, which varies during combat, and gameplay after the opening; no release profile', 'Velocidade, que varia durante o combate, e o gameplay depois da abertura; sem perfil de release'),
      },
      {
        area: both('El Chavo', 'El Chavo'),
        done: both('Original intro, six SPU workers, streamed AOT jobs and original registry creation in virtual flash', 'Intro original, seis workers de SPU, jobs AOT em streaming e criação do registro original em flash virtual'),
        next: both('Save indicator, menu and gameplay', 'Indicador de save, menu e gameplay'),
      },
      {
        area: both('Original VSH/XMB', 'VSH/XMB original'),
        done: both('Development only: with your own firmware 4.93, the original VSH boots and stays open in the XMB, with categories, lists, settings, wave and sound. The controller moves through it', 'Só em desenvolvimento: com o seu firmware 4.93, o VSH original inicia e permanece aberto na XMB, com categorias, listas, ajustes, onda e som. O controle navega por ela'),
        next: both('Starting titles and returning; the published preview does not include it', 'Iniciar jogos e voltar; o preview publicado não a inclui'),
      },
      {
        area: both('Runtime and platforms', 'Runtime e plataformas'),
        done: both('Windows x64 with real D3D12 GPU execution; Linux x64 builds, passes its tests and runs the runner fixture', 'Windows x64 com execução real em GPU D3D12; Linux x64 compila, passa nos testes e roda a fixture do runner'),
        next: both('Game evidence outside Windows; macOS, ARM64 and Steam Deck', 'Evidência com jogos fora do Windows; macOS, ARM64 e Steam Deck'),
      },
    ],
    highlights: [
      { date: '2027-01-02', text: both('On main, textures that did not change are checked with less work. One title scene went from 24.8–27.0 to 27.9–28.6 FPS.', 'Na main, texturas que não mudaram são conferidas com menos trabalho. Uma cena de tela de título passou de 24,8–27,0 para 27,9–28,6 FPS.') },
      { date: '2026-12-31', text: both('On main, the opening fight of God of War: Ascension averaged 26 FPS over 30 seconds.', 'Na main, a luta de abertura de God of War: Ascension teve média de 26 FPS em 30 segundos.') },
      { date: '2026-12-29', text: both('On main, the opening fight of God of War: Ascension runs and answers to the controller, at about 8 FPS.', 'Na main, a luta de abertura de God of War: Ascension roda e responde ao controle, a cerca de 8 FPS.') },
      { date: '2026-12-28', text: both('0.47.1-preview.1 for Windows x64: Prepare can now install the missing C++ tools and then continue.', '0.47.1-preview.1 para Windows x64: o Prepare agora consegue instalar as ferramentas C++ que faltam e continuar.') },
      { date: '2026-12-22', text: both('The original 4.93 XMB runs as a diagnostic, with its wave, categories, settings and sound. Reaching it takes about 33 seconds, down from 125. It does not start games yet.', 'A XMB 4.93 original roda como diagnóstico, com a onda, as categorias, os ajustes e o som. Chegar a ela leva cerca de 33 segundos, antes 125. Ela ainda não inicia jogos.') },
      { date: '2026-12-21', text: both('Release notes for 0.4.49-preview.1, a version that did not go out: re-preparation required, a local user for Play, native 4× MSAA and exact depth bounds; Angry Birds checked with a physical controller, God of War I not revalidated.', 'Notas da 0.4.49-preview.1, versão que não chegou a sair: é preciso preparar de novo, criar um usuário local para o Play, MSAA 4× nativo e depth bounds exatos; Angry Birds conferido com controle físico, God of War I não revalidado.') },
      {
        date: '2026-12-11',
        text: both('0.1.0-preview.1 published for Windows x64: a Qt launcher, verified profiles for Angry Birds Trilogy and God of War I, save export/import and offline trophies. Validated from the extracted package on an RTX 4070.', '0.1.0-preview.1 publicada para Windows x64: launcher Qt, perfis verificados para Angry Birds Trilogy e God of War I, exportação/importação de saves e troféus offline. Validada a partir do pacote extraído numa RTX 4070.'),
      },
      {
        date: '2026-12-09',
        text: both('God of War I plays its MPEG-2 opening through AOT SPU decoding and reaches controllable first-level combat, at about 3–4.5 FPS.', 'God of War I exibe a abertura em MPEG-2 por decodificação AOT de SPU e chega ao combate controlável da primeira fase, a cerca de 3–4,5 FPS.'),
      },
      {
        date: '2026-12-08',
        text: both('Linux x64 build restored: it passes its CTest suite and runs the runner fixture (Ubuntu under WSL, Clang 21).', 'Build para Linux x64 restaurado: passa na suíte do CTest e roda a fixture do runner (Ubuntu no WSL, Clang 21).'),
      },
      {
        date: '2026-12-05',
        text: both('God of War I reaches its original menus, difficulty selection and new-game loading in an isolated native-MSAA experiment; El Chavo plays its original intro with six SPU workers.', 'God of War I chega aos menus originais, à escolha de dificuldade e ao carregamento de novo jogo em um experimento isolado com MSAA nativo; El Chavo exibe sua intro original com seis workers de SPU.'),
      },
      {
        date: '2026-12-04',
        text: both('Offline trophies: signed trophy packages are validated and installed, and unlocks are persisted before the game receives its reply.', 'Troféus offline: pacotes de troféus assinados são validados e instalados, e os desbloqueios são gravados antes de o jogo receber a resposta.'),
      },
      {
        date: '2026-12-02',
        text: both('Angry Birds Trilogy (BLUS31054 01.00) completed Classic 1-1 with 29,850 points and loaded 1-2: aiming, launches, collisions, scoring and the original level-completion screen, with a virtual controller on an RTX 4070.', 'Angry Birds Trilogy (BLUS31054 01.00) concluiu a Classic 1-1 com 29.850 pontos e carregou a 1-2: mira, lançamentos, colisões, pontuação e a tela original de fase concluída, com controle virtual em uma RTX 4070.'),
      },
      {
        date: '2026-11-30',
        text: both('Original VSH boot diagnostics advance through threads, PRX lifecycle, audio and service initialization. Complete XMB boot is still pending.', 'Os diagnósticos de boot do VSH original avançam por threads, ciclo de vida de PRX, áudio e inicialização de serviços. O boot completo do XMB ainda está pendente.'),
      },
    ],
    platforms: [
      { name: 'Windows x64', state: 'evidence', note: both('Previous package validated with original software', 'Pacote anterior validado com software original') },
      { name: 'Linux x64', state: 'ci', note: both('Builds and passes tests; no game evidence', 'Compila e passa nos testes; sem evidência com jogos') },
      { name: 'Windows ARM64, Linux ARM64, macOS', state: 'ci', note: both('Unpublished CI candidates', 'Candidatos da CI, não publicados') },
    ],
    shots: [
      {
        id: 'ascension',
        kind: 'capture',
        title: both('God of War: Ascension', 'God of War: Ascension'),
        caption: both('Fighting on the ramparts.', 'Combate nas muralhas.'),
      },
      {
        id: 'ascension-combo',
        kind: 'capture',
        title: both('God of War: Ascension', 'God of War: Ascension'),
        caption: both('Nine-hit combo in the prison.', 'Combo de nove golpes na prisão.'),
      },
    ],
    videos: [],
    bannerAlt: both('Official ps3-native banner: concept art depicting CELL, SPUs, RSX and native PC execution; not a gameplay screenshot.', 'Banner oficial do ps3-native: arte conceitual com CELL, SPUs, RSX e execução nativa no PC; não é uma captura de gameplay.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Download and install', 'Download e instalação'), path: '#download-and-install' },
      { label: both('Current status', 'Status atual'), path: '#current-status' },
      { label: both('Third-party notices', 'Avisos de terceiros'), path: 'blob/main/THIRD_PARTY_NOTICES.md' },
      { label: both('Architecture and validation rules', 'Regras de arquitetura e validação'), path: 'blob/main/AGENTS.md' },
    ],
    contributing: null,
    license: both(
      'Own code is BSD-3-Clause. ps3recomp is MIT with additional bundled licenses, including its default LGPL-2.1 ATRAC decoder.',
      'O código próprio é BSD-3-Clause. O ps3recomp é MIT, com licenças adicionais incluídas, entre elas o decodificador ATRAC padrão sob LGPL-2.1.',
    ),
    credits: both(
      'Built on ps3recomp by Ned Heller (sp00nznet). RPCS3 is a technical reference only; its GPL implementation is not copied into the project.',
      'Construído sobre o ps3recomp, de Ned Heller (sp00nznet). O RPCS3 é apenas uma referência técnica; sua implementação GPL não é copiada para o projeto.',
    ),
  },

  {
    slug: 'megadrive-native',
    name: 'megadrive-native',
    console: 'Mega Drive',
    maker: 'Sega',
    year: 1988,
    silicon: 'Motorola 68000 · Zilog Z80 · VDP · YM2612 / PSG · Mega-CD · 32X SH-2',
    isa: 'M68K',
    accent: '#ff6b5e',
    accentSoft: '#7a2620',
    tagline: both(
      'Offline 68000, Z80 and SH-2 recompilation with an ares-based runtime for Mega Drive, Mega-CD and 32X.',
      'Runtime baseado no ares com recompilação offline de 68000, Z80 e SH-2 para Mega Drive, Mega-CD e 32X.',
    ),
    summary: both(
      'Translates cartridge and disc code ahead of time and runs it on one native machine built from pinned ares hardware. Golden Axe, the Sega CD BIOS, the first stage of Sonic CD (after several play-then-prepare rounds) and the first fight of Mortal Kombat II (32X) have run on Windows x64. The alpha is out for Windows.',
      'Traduz antecipadamente o código de cartuchos e discos e o executa em uma única máquina nativa montada com o hardware do ares em versão fixada. Golden Axe, a BIOS do Sega CD, a primeira fase de Sonic CD (depois de várias rodadas de jogar e preparar) e a primeira luta de Mortal Kombat II (32X) já rodaram no Windows x64. A alpha está disponível para Windows.',
    ),
    reached: both(
      'Golden Axe at 59.94 fps, Sonic CD first stage after prepare rounds, Mortal Kombat II 32X first fight',
      'Golden Axe a 59,94 fps, primeira fase de Sonic CD depois de rodadas de preparação, primeira luta de Mortal Kombat II no 32X',
    ),
    tech: both('68000/Z80/SH-2 AOT · ares hardware · Qt launcher', 'AOT 68000/Z80/SH-2 · hardware do ares · launcher Qt'),
    status: { label: both('Experimental · alpha release', 'Experimental · release alpha'), tone: 'release' },
    stage: {
      release: { en: '0.9.1-alpha.1 (28 Dec) for Windows x64 and ARM64 adds optional RetroAchievements for cartridges and offers to install the missing Microsoft components. The documented game results come from the previous alpha on Windows x64: Golden Axe ran at 59.94 fps, Sonic CD reached its first stage after several prepare rounds, and Mortal Kombat II (32X) reached its first fight at 35 fps, below the original 60.', pt: 'A 0.9.1-alpha.1 (28/12) para Windows x64 e ARM64 traz RetroAchievements opcional para cartuchos e oferece a instalação dos componentes da Microsoft que faltarem. Os resultados documentados com jogos são da alpha anterior no Windows x64: Golden Axe rodou a 59,94 fps, Sonic CD chegou à primeira fase depois de várias rodadas de preparação, e Mortal Kombat II (32X) chegou à primeira luta a 35 fps, abaixo dos 60 originais.' },
      main: { en: 'Cold Mega-CD preparation derives the disc’s boot programs and follows its CDC transfers offline: Sonic CD runs 2,400 headless frames with no earlier runs, but still stops before its title program. Controller port 2, optional RetroAchievements for cartridges, and an SDL3 adapter for Linux and macOS kept as CI candidates and never run interactively.', pt: 'A preparação a frio do Mega-CD deriva os programas de boot do disco e segue offline as transferências do CDC: Sonic CD roda 2.400 frames sem janela sem execuções anteriores, mas ainda para antes do programa da tela de título. Porta de controle 2, RetroAchievements opcional para cartuchos e um adaptador SDL3 para Linux e macOS, mantido como candidato de CI e nunca executado de forma interativa.' },
      research: { en: 'Sonic CD gameplay from a cold preparation, the original 60 fps on 32X from the package, SVP, Mega-CD + 32X and Master System mode.', pt: 'Gameplay de Sonic CD com preparação a frio, os 60 fps originais no 32X a partir do pacote, SVP, Mega-CD + 32X e modo Master System.' },
    },
    intro: [
      both(
        'megadrive-native is static ahead-of-time recompilation plus an integrated hardware runtime for the Mega Drive / Genesis family. The 68000 and Z80, the Mega-CD’s second 68000 and both 32X SH-2 processors run prepared native operations against one shared hardware state: VDP, FM/PSG, buses, controllers and timing come from a pinned, ISC-licensed ares revision.',
        'O megadrive-native é recompilação estática antecipada mais um runtime de hardware integrado para a família Mega Drive / Genesis. O 68000 e o Z80, o segundo 68000 do Mega-CD e os dois SH-2 do 32X executam operações nativas preparadas sobre um único estado de hardware: VDP, FM/PSG, barramentos, controles e temporização vêm de uma revisão fixada do ares, com licença ISC.',
      ),
      both(
        'Code that was not prepared stops the session with AOT_MISS (exit 3) instead of being interpreted. The stop records the RAM program, and the next Prepare includes it. Nothing is compiled while a game runs. The desktop launcher manages the library, BIOS images, saves and controls; it is a PC manager, not a console menu.',
        'Código que não foi preparado interrompe a sessão com AOT_MISS (código 3) em vez de ser interpretado. A parada registra o programa da RAM, e o próximo Prepare o inclui. Nada é compilado enquanto o jogo roda. O launcher de desktop gerencia biblioteca, BIOS, saves e controles; é um gerenciador para PC, não um menu de console.',
      ),
    ],
    goals: [
      both('Native AOT for the SVP (Virtua Racing) and a combined Mega-CD + 32X machine; both are proposed in the architecture document.', 'AOT nativo para o SVP (Virtua Racing) e uma máquina Mega-CD + 32X combinada; as duas coisas estão propostas no documento de arquitetura.'),
      both('Commercial cartridges with SRAM, EEPROM and mappers, which so far are tested only with the project’s own synthetic programs.', 'Cartuchos comerciais com SRAM, EEPROM e mappers, que até agora só foram testados com programas sintéticos do próprio projeto.'),
      both('32X at full speed from the published package (it reaches near 60 fps only with a locally tuned build).', '32X em velocidade total a partir do pacote publicado (hoje só chega perto de 60 fps com um build ajustado localmente).'),
      both('Interactive window, audio and input on Linux and macOS.', 'Janela, áudio e entrada interativos no Linux e no macOS.'),
      both('Physical controllers and audible output checked on every release.', 'Controles físicos e áudio audível verificados em cada release.'),
    ],
    pipeline: [
      {
        title: both('Import', 'Importar'),
        body: both('Raw .md, .gen, .bin or .32x cartridges and .cue discs are identified by SHA-256 and referenced in place. Originals are only read.', 'Cartuchos .md, .gen, .bin ou .32x brutos e discos .cue são identificados por SHA-256 e referenciados onde estão. Os originais são apenas lidos.'),
      },
      {
        title: both('Prepare offline', 'Preparar offline'),
        body: both('Cold static analysis covers the ROM; RAM programs recorded by earlier stops are added. The result is compiled into a native machine with clang-cl.', 'A análise estática a frio cobre a ROM; programas de RAM registrados em paradas anteriores são adicionados. O resultado é compilado numa máquina nativa com o clang-cl.'),
      },
      {
        title: both('Run on shared hardware', 'Rodar no hardware compartilhado'),
        body: both('One session holds the ares devices, the Mega-CD sub-CPU and Word RAM, and both 32X SH-2 contexts, all on the same clocks.', 'Uma sessão contém os dispositivos do ares, a sub-CPU e a Word RAM do Mega-CD e os dois contextos SH-2 do 32X, todos nos mesmos clocks.'),
      },
      {
        title: both('Stop on a miss', 'Parar quando falta código'),
        body: both('Disc-loaded or computed code that was not prepared ends the session with AOT_MISS. Prepare again, then play.', 'Código carregado do disco ou calculado que não foi preparado encerra a sessão com AOT_MISS. Prepare de novo e jogue.'),
      },
    ],
    matrix: [
      {
        area: both('Mega Drive cartridges', 'Cartuchos de Mega Drive'),
        done: both('Golden Axe (World) Rev A: 1,800 windowed frames at 59.94 fps from the package; NTSC-U, NTSC-J and PAL profiles', 'Golden Axe (World) Rev A: 1.800 frames em janela a 59,94 fps a partir do pacote; perfis NTSC-U, NTSC-J e PAL'),
        next: both('A validated commercial game on NTSC-J and PAL; full campaigns', 'Um jogo comercial validado em NTSC-J e PAL; campanhas completas'),
      },
      {
        area: both('Mega-CD / Sega CD', 'Mega-CD / Sega CD'),
        done: both('USA 1.10 BIOS screens, CD Player, backup RAM and CD-DA. Sonic CD (USA) first stage, but only after seven play-then-prepare rounds (alpha.2 regression, 10 Dec). Prepared cold on main, it now follows the disc’s CDC transfers: 2,400 headless frames on erased backup RAM, but with formatted backup RAM and Start it stops at frame 1,139 before the title program (19 Dec). Japan 1.00p and Europe 1.00 BIOS menus headless', 'Telas da BIOS USA 1.10, CD Player, backup RAM e CD-DA. Primeira fase de Sonic CD (USA), mas só depois de sete rodadas de jogar e preparar (regressão da alpha.2, 10/12). Preparado a frio na main, agora ele segue as transferências do CDC do disco: 2.400 frames sem janela com a backup RAM apagada, mas com a backup RAM formatada e Start ele para no frame 1.139, antes do programa da tela de título (19/12). Menus das BIOS Japan 1.00p e Europe 1.00 sem janela'),
        next: both('Sonic CD title and gameplay from a cold preparation; Model 2 BIOS beyond its title screen', 'Tela de título e gameplay de Sonic CD com preparação a frio; BIOS do Model 2 além da tela de título'),
      },
      {
        area: both('32X', '32X'),
        done: both('Mortal Kombat II (Japan, USA) first fight with dual SH-2 AOT; 35–55 fps headless and 35 fps windowed', 'Primeira luta de Mortal Kombat II (Japão, EUA) com AOT dos dois SH-2; 35–55 fps headless e 35 fps em janela'),
        next: both('Original 60 fps from the package; other 32X cartridges', '60 fps originais a partir do pacote; outros cartuchos de 32X'),
      },
      {
        area: both('Boards and saves', 'Placas e saves'),
        done: both('SRAM and serial EEPROM persistence, banked ROM dispatched natively, Realtec mapper, TMSS boot with your own ROM (synthetic tests only)', 'Persistência de SRAM e EEPROM serial, ROM em bancos despachada nativamente, mapper Realtec, boot por TMSS com a sua própria ROM (só testes sintéticos)'),
        next: both('A commercial save or mapper cartridge', 'Um cartucho comercial com save ou mapper'),
      },
      {
        area: both('Not implemented', 'Não implementado'),
        done: both('Refused with a reason at preparation', 'Recusado com motivo na preparação'),
        next: both('SVP, Mega-CD + 32X, multitaps, light guns, Master System mode', 'SVP, Mega-CD + 32X, multitaps, pistolas de luz, modo Master System'),
      },
    ],
    highlights: [
      { date: '2026-12-29', text: both('On main, the launcher fetches missing covers and keeps them for offline use, and RetroAchievements also works in Linux and macOS builds.', 'Na main, o launcher busca as capas que faltam e as guarda para uso offline, e o RetroAchievements também entra nos builds para Linux e macOS.') },
      { date: '2026-12-28', text: both('0.9.1-alpha.1 for Windows x64 and ARM64, with optional RetroAchievements and automatic setup of the build tools.', '0.9.1-alpha.1 para Windows x64 e ARM64, com RetroAchievements opcional e configuração automática das ferramentas.') },
      { date: '2026-12-19', text: both('Cold Mega-CD preparation follows ordered CDC transfers and Word RAM handoffs: Sonic CD runs 2,400 headless frames with no earlier runs, but title and gameplay from a cold preparation remain open.', 'A preparação a frio do Mega-CD segue as transferências ordenadas do CDC e as trocas de Word RAM: Sonic CD roda 2.400 frames sem janela sem execuções anteriores, mas a tela de título e o gameplay com preparação a frio continuam em aberto.') },
      { date: '2026-12-14', text: both('Cold Sonic CD preparation derives the disc’s boot programs offline: the game reaches its license screen and first loaded file (frame 996) with no earlier runs. Gameplay still needs captured variants.', 'A preparação a frio de Sonic CD deriva offline os programas de boot do disco: o jogo chega à tela de licença e ao primeiro arquivo carregado (frame 996) sem execuções anteriores. O gameplay ainda precisa de variantes capturadas.') },
      {
        date: '2026-12-11',
        text: both('0.1.0-alpha.2 published for Windows x64 and ARM64, with the desktop launcher, bundled Python/CMake/Ninja and an update check. Only Windows x64 was validated with original software.', '0.1.0-alpha.2 publicada para Windows x64 e ARM64, com o launcher de desktop, Python/CMake/Ninja incluídos e verificação de atualizações. Só o Windows x64 foi validado com software original.'),
      },
      {
        date: '2026-12-10',
        text: both('Cartridges can boot through the console’s own TMSS ROM; Realtec mapper, X24C02 EEPROM boards and Mega-CD Model 2 BIOS profiles added.', 'Cartuchos podem iniciar pela ROM TMSS do próprio console; mapper Realtec, placas com EEPROM X24C02 e perfis de BIOS do Mega-CD Model 2 adicionados.'),
      },
      {
        date: '2026-12-09',
        text: both('SRAM/EEPROM saves persist between sessions, banked ROM runs natively, and RAM programs are prepared by cold static analysis.', 'Saves em SRAM/EEPROM persistem entre sessões, a ROM em bancos roda nativamente e os programas de RAM são preparados por análise estática a frio.'),
      },
      {
        date: '2026-12-07',
        text: both('Original Mega-CD BIOS and Sonic CD boot with native CPU contexts and Word RAM AOT; 32X cartridges boot with dual SH-2 AOT.', 'A BIOS original do Mega-CD e Sonic CD iniciam com contextos de CPU nativos e AOT da Word RAM; cartuchos de 32X iniciam com AOT dos dois SH-2.'),
      },
      {
        date: '2026-12-07',
        text: both('Golden Axe (World) Rev A runs through offline AOT on Windows x64: title, menu and first stage, with keyboard controls and sound confirmed by the maintainer.', 'Golden Axe (World) Rev A roda por AOT offline no Windows x64: título, menu e primeira fase, com controles pelo teclado e som confirmados pelo mantenedor.'),
      },
    ],
    platforms: [
      { name: 'Windows x64', state: 'evidence', note: both('Previous package validated with original software', 'Pacote anterior validado com software original') },
      { name: 'Windows ARM64', state: 'package', note: both('Published, never run on ARM64 hardware', 'Publicado, nunca rodou em hardware ARM64') },
      { name: 'Linux x64 / ARM64', state: 'ci', note: both('CI candidates with an SDL 3 adapter; not run interactively, not published', 'Candidatos da CI com adaptador SDL 3; sem sessão interativa, não publicados') },
      { name: 'macOS Intel / Apple Silicon', state: 'ci', note: both('CI candidates with an SDL 3 adapter; not run interactively, not published', 'Candidatos da CI com adaptador SDL 3; sem sessão interativa, não publicados') },
    ],
    shots: [
      {
        id: 'golden-axe',
        kind: 'capture',
        title: both('Golden Axe', 'Golden Axe'),
        caption: both('Magic attack in the forest.', 'Ataque mágico na floresta.'),
      },
      {
        id: 'launcher-library',
        kind: 'capture',
        title: both('Game library', 'Biblioteca de jogos'),
        caption: both('Cartridges with cover art.', 'Cartuchos com capas.'),
      },
    ],
    videos: [],
    bannerAlt: both('Official megadrive-native banner: concept art of a stylized 16-bit console and 68000 chip linked by circuit traces to a modern monitor; not a game screenshot.', 'Banner oficial do megadrive-native: arte conceitual de um console estilizado de 16 bits e um chip 68000 ligados por trilhas de circuito a um monitor moderno; não é uma captura de jogo.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Download and install', 'Download e instalação'), path: '#download-and-install' },
      { label: both('Compatibility by system', 'Compatibilidade por sistema'), path: '#compatibility-by-system' },
      { label: both('Build from source', 'Compilar a partir do código'), path: '#build-from-source' },
      { label: both('Architecture', 'Arquitetura'), path: 'blob/main/docs/architecture.md' },
      { label: both('Third-party notices', 'Avisos de terceiros'), path: 'blob/main/THIRD_PARTY_NOTICES.md' },
    ],
    contributing: null,
    license: both(
      'Own code and the launcher are BSD-3-Clause. The package also contains ares (ISC), Qt 6.8 (LGPL-3.0, dynamically linked), Python, CMake, Ninja and the Microsoft C++ runtime, each under its own terms.',
      'O código próprio e o launcher são BSD-3-Clause. O pacote também contém o ares (ISC), o Qt 6.8 (LGPL-3.0, ligado dinamicamente), Python, CMake, Ninja e o runtime C++ da Microsoft, cada um com seus próprios termos.',
    ),
    credits: both(
      'Hardware devices from ares (Near et al. and the ares team). PicoDrive, Genesis Plus GX, segagenesisrecomp, genrecomp and Musashi are technical references only.',
      'Dispositivos de hardware do ares (Near et al. e equipe do ares). PicoDrive, Genesis Plus GX, segagenesisrecomp, genrecomp e Musashi são apenas referências técnicas.',
    ),
  },

  {
    slug: 'snes-native',
    name: 'snes-native',
    console: 'Super Nintendo',
    maker: 'Nintendo',
    year: 1990,
    silicon: 'Ricoh 5A22 (65C816) · SPC700 / S-DSP · PPU1 / PPU2',
    isa: '65C816',
    accent: '#c084fc',
    accentSoft: '#4c2a73',
    tagline: both(
      'Offline 65C816 and SPC700 recompilation with an integrated hardware runtime.',
      'Recompilação offline de 65C816 e SPC700 com runtime de hardware integrado.',
    ),
    summary: both(
      'Prepares address-bound 65C816 and SPC700 operations ahead of time and runs them with one pinned ares hardware state. On Windows x64, Super Mario World, both Donkey Kong Country games, Yoshi’s Island (Super FX) and A Link to the Past reached gameplay, and the maintainer reported good picture, sound and controls in the first two. The beta has packages for six platforms; only Windows x64 is validated.',
      'Prepara antecipadamente operações de 65C816 e SPC700 ligadas a endereços e as executa com um único estado de hardware do ares em versão fixada. No Windows x64, Super Mario World, os dois Donkey Kong Country, Yoshi’s Island (Super FX) e A Link to the Past chegaram ao gameplay, e o mantenedor relatou boa imagem, som e controles nos dois primeiros. A beta tem pacotes para seis plataformas; só o Windows x64 está validado.',
    ),
    reached: both('Super Mario World, Donkey Kong Country, Yoshi’s Island and A Link to the Past in gameplay', 'Super Mario World, Donkey Kong Country, Yoshi’s Island e A Link to the Past em gameplay'),
    tech: both('65C816/SPC700 AOT · ares hardware · SDL 3 / Qt launcher', 'AOT 65C816/SPC700 · hardware do ares · launcher SDL 3 / Qt'),
    status: { label: both('Experimental · beta release', 'Experimental · release beta'), tone: 'release' },
    stage: {
      release: { en: '0.6.1-beta.1 (28 Dec) has packages for Windows, Linux and macOS on x64 and ARM64, all with Python, CMake and Ninja, and the launcher asks before installing what is missing. The documented game results come from the previous beta on Windows x64: Super Mario World, both Donkey Kong Country games, Yoshi’s Island (Super FX) and A Link to the Past reached gameplay. SA-1 and DSP-1 games and PAL cartridges are not validated.', pt: 'A 0.6.1-beta.1 (28/12) traz pacotes para Windows, Linux e macOS em x64 e ARM64, todos com Python, CMake e Ninja, e o launcher pergunta antes de instalar o que faltar. Os resultados documentados com jogos são da beta anterior no Windows x64: Super Mario World, os dois Donkey Kong Country, Yoshi’s Island (Super FX) e A Link to the Past chegaram ao gameplay. Jogos com SA-1 e DSP-1 e cartuchos PAL não estão validados.' },
      main: { en: 'Since the first beta: a Super Mario World recheck found no save progression, Zelda reached the Lamp and the outdoor guard, BS-X routines built in download RAM are prepared offline, and optional RetroAchievements arrived for cartridges. NTSC and PAL frame rates were measured on the owned test cartridge (60.16 and 50.07 fps in a window). On 2 Jan, with scripted input, Super Mario Kart reached a race and Super Mario All-Stars + Super Mario World reached World 1-1; before, both stopped at startup. The same day, with help from memory captured in earlier runs, Doom and The Mask reached a level, Chrono Trigger its opening dialogue and Super Mario RPG (SA-1) its opening castle, where Mario moves.', pt: 'Depois da primeira beta: uma nova checagem do Super Mario World não achou progresso no save, o Zelda chegou à Lamparina e ao guarda lá fora, as rotinas do BS-X montadas na RAM de download são preparadas offline, e chegou o RetroAchievements opcional para cartuchos. As taxas de quadros NTSC e PAL foram medidas no cartucho de teste próprio (60,16 e 50,07 fps em janela). Em 02/01, com entrada roteirizada, Super Mario Kart chegou a uma corrida e Super Mario All-Stars + Super Mario World chegou ao World 1-1; antes, os dois paravam ao iniciar. No mesmo dia, com a ajuda de memória capturada em execuções anteriores, Doom e The Mask chegaram a uma fase, Chrono Trigger ao diálogo de abertura e Super Mario RPG (SA-1) ao castelo da abertura, onde Mario se move.' },
      research: { en: 'Super Mario RPG (SA-1) past its opening, other coprocessors, Super Mario Kart (DSP-1) beyond its first race, PAL cartridges, Super Mario World showing its save in-game, Yoshi’s Island past the first level, and Linux and macOS outside CI.', pt: 'Super Mario RPG (SA-1) além da abertura, outros coprocessadores, Super Mario Kart (DSP-1) além da primeira corrida, cartuchos PAL, Super Mario World mostrando o save dentro do jogo, Yoshi’s Island além da primeira fase, e Linux e macOS fora da CI.' },
    },
    intro: [
      both(
        'snes-native identifies a cartridge, prepares its 65C816 and SPC700 code offline, compiles a native machine and boots the cartridge’s RESET vector. Buses, clocks, DMA/HDMA, NMI/IRQ, PPU1/PPU2, memories and the S-DSP come from one pinned ares revision. No console menu is invented: BS-X’s town, for example, runs from the original cartridge.',
        'O snes-native identifica um cartucho, prepara offline o código de 65C816 e SPC700, compila uma máquina nativa e inicia pelo vetor RESET do cartucho. Barramentos, clocks, DMA/HDMA, NMI/IRQ, PPU1/PPU2, memórias e o S-DSP vêm de uma revisão fixada do ares. Nenhum menu de console é inventado: a cidade do BS-X, por exemplo, roda a partir do cartucho original.',
      ),
      both(
        'There is no interpreter or JIT. An address that was not prepared ends the session with AOT_MISS (exit 3), and the next Prepare includes it. Imported, compiled, rendered and playable are tracked as separate states, and no commercial game is certified complete.',
        'Não há interpretador nem JIT. Um endereço que não foi preparado encerra a sessão com AOT_MISS (código 3), e o próximo Prepare o inclui. Importado, compilado, renderizado e jogável são acompanhados como estados separados, e nenhum jogo comercial é certificado como completo.',
      ),
    ],
    goals: [
      both('Full campaigns and in-game save/reload certified for commercial games.', 'Campanhas completas e save/reload dentro do jogo certificados em jogos comerciais.'),
      both('A validated commercial game on the DSP-1 family and SA-1 profiles, as Yoshi’s Island now is for Super FX; PAL cartridges validated too.', 'Um jogo comercial validado nos perfis da família DSP-1 e SA-1, como o Yoshi’s Island já é para o Super FX; cartuchos PAL validados também.'),
      both('Linux, macOS and Windows ARM64 sessions checked on real displays, audio devices and controllers.', 'Sessões no Linux, macOS e Windows ARM64 verificadas em telas, dispositivos de áudio e controles reais.'),
      both('Super Game Boy, BS-X broadcasts and Sufami Turbo slot B with original firmware evidence.', 'Super Game Boy, transmissões do BS-X e slot B do Sufami Turbo com evidência de firmware original.'),
      both('A Native/Enhanced graphics path that keeps the same state, effects and timing.', 'Um caminho gráfico Native/Enhanced que mantenha o mesmo estado, efeitos e temporização.'),
    ],
    pipeline: [
      {
        title: both('Import', 'Importar'),
        body: both('Raw .sfc or .smc dumps are identified by SHA-256 and referenced in place. LoROM, HiROM and ExHiROM are recognized; unsupported chips are refused.', 'Dumps .sfc ou .smc brutos são identificados por SHA-256 e referenciados onde estão. LoROM, HiROM e ExHiROM são reconhecidos; chips não suportados são recusados.'),
      },
      {
        title: both('Prepare offline', 'Preparar offline'),
        body: both('65C816 and SPC700 code becomes address-bound native operations. The 64-byte SPC700 IPL from your own console is required.', 'O código de 65C816 e SPC700 vira operações nativas ligadas a endereços. A IPL de 64 bytes do SPC700, do seu próprio console, é obrigatória.'),
      },
      {
        title: both('One hardware state', 'Um estado de hardware'),
        body: both('Native code runs with the ares buses, clocks, DMA/HDMA, interrupts, PPU and S-DSP in one session. Coprocessor profiles bind their code the same way.', 'O código nativo roda com barramentos, clocks, DMA/HDMA, interrupções, PPU e S-DSP do ares numa única sessão. Os perfis de coprocessador ligam o código deles do mesmo jeito.'),
      },
      {
        title: both('Stop on a miss', 'Parar quando falta código'),
        body: both('Unprepared code exits with AOT_MISS (exit 3). Prepare again to include it. Nothing is compiled while the game runs.', 'Código não preparado encerra com AOT_MISS (código 3). Prepare de novo para incluí-lo. Nada é compilado enquanto o jogo roda.'),
      },
    ],
    matrix: [
      {
        area: both('Super Mario World (USA)', 'Super Mario World (USA)'),
        done: both('Cold preparation; title and intro; good picture, audible sound and controls reported by the maintainer. Yoshi’s House was reported earlier, but a 17 Dec recheck found the SRAM unchanged and three empty slots in a new process, so file creation is not established', 'Preparação a frio; título e introdução; boa imagem, som audível e controles relatados pelo mantenedor. Yoshi’s House foi relatada antes, mas uma nova checagem em 17/12 encontrou a SRAM sem mudança e três slots vazios num novo processo, então a criação de arquivo não está comprovada'),
        next: both('A save created and shown again by the game; full campaign', 'Um save criado e mostrado de novo pelo jogo; campanha completa'),
      },
      {
        area: both('Yoshi’s Island and A Link to the Past', 'Yoshi’s Island e A Link to the Past'),
        done: both('Yoshi’s Island (Rev 1, Super FX 2) under recorded input: the welcome tutorial was confirmed again on 19 Dec, while an earlier level 1-1 report is not re-established; 61.5–71.0 fps headless with no frame pacing on an otherwise idle machine. Zelda: name registration, the Lamp and the rainy outdoor guard dialogue; the registered file appears in Player Select in a new session', 'Yoshi’s Island (Rev 1, Super FX 2) com entrada gravada: o tutorial de boas-vindas foi confirmado de novo em 19/12, enquanto um relato anterior da fase 1-1 não foi restabelecido; 61,5–71,0 fps sem janela e sem limitação de quadros numa máquina sem outras cargas. Zelda: registro do nome, a Lamparina e o diálogo do guarda na chuva lá fora; o arquivo registrado aparece no Player Select numa nova sessão'),
        next: both('More speed margin for Yoshi’s Island (about 45 fps with a busy CPU); past the first level and past Zelda’s opening', 'Mais margem de velocidade para Yoshi’s Island (cerca de 45 fps com a CPU ocupada); além da primeira fase e além da abertura de Zelda'),
      },
      {
        area: both('Donkey Kong Country 1 and 2', 'Donkey Kong Country 1 e 2'),
        done: both('DKC Rev 2: first level, Game Over and file select, with picture, sound and controls reported good. DKC2 Rev 1: first level with recorded input', 'DKC Rev 2: primeira fase, Game Over e seleção de arquivo, com imagem, som e controles relatados como bons. DKC2 Rev 1: primeira fase com entrada gravada'),
        next: both('Longer play sessions', 'Sessões de jogo mais longas'),
      },
      {
        area: both('More cartridges', 'Mais cartuchos'),
        done: both('On main (2 Jan), with scripted input and sound: a race in Super Mario Kart, World 1-1 in Super Mario All-Stars + Super Mario World, the first pitch in Super Baseball Simulator 1.000 and the maze in Ms. Pac-Man. SimCity 2000 reached map selection. With captured memory: a level in Doom and The Mask, and the opening of Chrono Trigger', 'Na main (02/01), com entrada roteirizada e som: uma corrida em Super Mario Kart, o World 1-1 em Super Mario All-Stars + Super Mario World, o primeiro arremesso em Super Baseball Simulator 1.000 e o labirinto em Ms. Pac-Man. SimCity 2000 chegou à seleção de mapa. Com memória capturada: uma fase em Doom e The Mask, e a abertura de Chrono Trigger'),
        next: both('Longer sessions, a speed test, and first starts without captured memory', 'Sessões mais longas, um teste de velocidade e primeiras aberturas sem memória capturada'),
      },
      {
        area: both('Adapters', 'Adaptadores'),
        done: both('BS-X (Japan) Rev 1 name registration and town, kept in a new session; Sufami Turbo BIOS to a slot-A match', 'BS-X (Japão) Rev 1 com registro de nome e cidade, mantidos numa nova sessão; BIOS do Sufami Turbo até uma partida no slot A'),
        next: both('BS-X memory packs and broadcasts, Sufami Turbo slot B, Super Game Boy with original firmware', 'Memory packs e transmissões do BS-X, slot B do Sufami Turbo, Super Game Boy com firmware original'),
      },
      {
        area: both('Coprocessors', 'Coprocessadores'),
        done: both('Super FX runs a commercial game (Yoshi’s Island); on main, DSP-1 runs a race in Super Mario Kart, and SA-1 runs the opening of Super Mario RPG', 'O Super FX roda um jogo comercial (Yoshi’s Island); na main, o DSP-1 roda uma corrida em Super Mario Kart, e o SA-1 roda a abertura de Super Mario RPG'),
        next: both('Super Mario RPG from a first start, without captured memory; CX4, S-DD1, SPC7110 and others', 'Super Mario RPG desde a primeira abertura, sem memória capturada; CX4, S-DD1, SPC7110 e outros'),
      },
      {
        area: both('Platforms', 'Plataformas'),
        done: both('Windows x64 validated; Linux and macOS sessions through SDL 3 pass CI on dummy drivers', 'Windows x64 validado; sessões no Linux e no macOS via SDL 3 passam na CI com drivers dummy'),
        next: both('Real display, audio and controller checks outside Windows x64', 'Verificação com tela, áudio e controle reais fora do Windows x64'),
      },
      {
        area: both('PAL', 'PAL'),
        done: both('Measured only on the project’s own test cartridge: 50.07 fps in a window against 60.16 fps for NTSC (documented after the beta)', 'Medido só no cartucho de teste do próprio projeto: 50,07 fps em janela contra 60,16 fps no NTSC (documentado depois da beta)'),
        next: both('A PAL game cartridge: none has been validated', 'Um cartucho de jogo PAL: nenhum foi validado'),
      },
    ],
    highlights: [
      { date: '2027-01-02', text: both('On main, Doom and The Mask reached a level and Super Mario RPG reached its opening castle, using memory captured in earlier runs.', 'Na main, Doom e The Mask chegaram a uma fase e Super Mario RPG chegou ao castelo da abertura, usando memória capturada em execuções anteriores.') },
      { date: '2027-01-02', text: both('On main, games that stopped while loading their sound now start. Super Mario Kart reached a race, and Super Mario All-Stars + Super Mario World reached World 1-1.', 'Na main, jogos que paravam ao carregar o som agora iniciam. Super Mario Kart chegou a uma corrida, e Super Mario All-Stars + Super Mario World chegou ao World 1-1.') },
      { date: '2026-12-29', text: both('On main, the launcher fetches missing covers and keeps them for offline use, and RetroAchievements also works in Linux and macOS builds.', 'Na main, o launcher busca as capas que faltam e as guarda para uso offline, e o RetroAchievements também entra nos builds para Linux e macOS.') },
      { date: '2026-12-28', text: both('0.6.1-beta.1 for six systems. The launcher requests the missing compiler on Windows, Linux and macOS.', '0.6.1-beta.1 para seis sistemas. O launcher solicita o compilador que faltar no Windows, no Linux e no macOS.') },
      { date: '2026-12-19', text: both('A Link to the Past reaches the Lamp and the rainy outdoor guard dialogue; only the name registration persists on reload.', 'A Link to the Past chega à Lamparina e ao diálogo do guarda na chuva lá fora; só o registro do nome persiste ao recarregar.') },
      { date: '2026-12-17', text: both('Super Mario World rechecked: the SRAM did not change and a new process showed three empty slots, so the earlier save result no longer stands.', 'Super Mario World conferido de novo: a SRAM não mudou e um novo processo mostrou três slots vazios, então o resultado anterior de save deixa de valer.') },
      {
        date: '2026-12-14',
        text: both('First beta, 0.3.3-beta.1, for Windows, Linux and macOS on x64 and ARM64. Yoshi’s Island is the first commercial Super FX game to run, The Legend of Zelda: A Link to the Past reaches play and keeps its file, and battery saves are now written every two seconds, so a crash no longer loses progress. Two packaging bugs found on a real PC were fixed before the release.', 'Primeira beta, 0.3.3-beta.1, para Windows, Linux e macOS em x64 e ARM64. Yoshi’s Island é o primeiro jogo comercial de Super FX a rodar, The Legend of Zelda: A Link to the Past chega ao jogo e mantém o arquivo, e os saves de bateria agora são gravados a cada dois segundos, então um travamento não perde mais o progresso. Dois defeitos de empacotamento achados num PC real foram corrigidos antes da release.'),
      },
      {
        date: '2026-12-11',
        text: both('0.1.0-alpha.2 published for Windows, Linux and macOS (x64 and ARM64). Linux and macOS get interactive sessions through SDL 3, so far tested only on CI dummy drivers.', '0.1.0-alpha.2 publicada para Windows, Linux e macOS (x64 e ARM64). Linux e macOS ganham sessões interativas via SDL 3, até agora testadas só com os drivers dummy da CI.'),
      },
      {
        date: '2026-12-09',
        text: both('Cold-prepared Super Mario World, Donkey Kong Country and DKC2 runs recorded after the coprocessor work; the maintainer reported good picture, sound and controls in SMW and DKC.', 'Execuções de Super Mario World, Donkey Kong Country e DKC2 preparadas a frio foram registradas depois do trabalho nos coprocessadores; o mantenedor relatou boa imagem, som e controles em SMW e DKC.'),
      },
      {
        date: '2026-12-09',
        text: both('SA-1 runs on the same offline 65C816 operations, Super FX GSU bytes and uPD7725 program addresses are bound to native steps, and the Super Game Boy fixture runs a Game Boy cartridge on native SM83.', 'O SA-1 roda nas mesmas operações offline de 65C816, os bytes do GSU do Super FX e os endereços de programa do uPD7725 são ligados a passos nativos, e a fixture do Super Game Boy roda um cartucho de Game Boy em SM83 nativo.'),
      },
      {
        date: '2026-12-07',
        text: both('Repository published. Homebrew Gothicvania runs 600 frames through offline AOT with no fallback.', 'Repositório publicado. O homebrew Gothicvania roda 600 frames por AOT offline sem fallback.'),
      },
    ],
    platforms: [
      { name: 'Windows x64', state: 'evidence', note: both('Previous package validated with original software', 'Pacote anterior validado com software original') },
      { name: 'Windows ARM64', state: 'package', note: both('Published, not run on ARM64 hardware', 'Publicado, não rodou em hardware ARM64') },
      { name: 'Linux x64 / ARM64', state: 'package', note: both('Published; CI dummy drivers only', 'Publicado; só drivers dummy da CI') },
      { name: 'macOS Intel / Apple Silicon', state: 'package', note: both('Published; CI dummy drivers only', 'Publicado; só drivers dummy da CI') },
    ],
    shots: [
      {
        id: 'donkey-kong-country-2',
        kind: 'capture',
        title: both('Donkey Kong Country 2', 'Donkey Kong Country 2'),
        caption: both('Diddy Kong on the pirate ship.', 'Diddy Kong no navio pirata.'),
      },
      {
        id: 'launcher-library',
        kind: 'capture',
        title: both('Game library', 'Biblioteca de jogos'),
        caption: both('Super Nintendo covers.', 'Capas de Super Nintendo.'),
      },
    ],
    videos: [],
    bannerAlt: both('Official snes-native banner: concept art of a Super Nintendo console and controller with chip labels; not a game screenshot.', 'Banner oficial do snes-native: arte conceitual de um console e controle Super Nintendo com rótulos de chips; não é uma captura de jogo.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Download and install', 'Download e instalação'), path: '#download-and-install' },
      { label: both('Proven compatibility', 'Compatibilidade comprovada'), path: '#proven-compatibility' },
      { label: both('Evidence', 'Evidências'), path: 'blob/main/docs/evidence.md' },
      { label: both('Build from source', 'Compilar a partir do código'), path: '#build-from-source' },
      { label: both('Architecture', 'Arquitetura'), path: 'blob/main/docs/architecture.md' },
      { label: both('Third-party notices', 'Avisos de terceiros'), path: 'blob/main/THIRD_PARTY_NOTICES.md' },
    ],
    contributing: null,
    license: both(
      'Own code is BSD-3-Clause. The pinned ares hardware is ISC; the packages also carry Qt, SDL 3 and the bundled build tools under their own terms.',
      'O código próprio é BSD-3-Clause. O hardware do ares em versão fixada é ISC; os pacotes também levam Qt, SDL 3 e as ferramentas de build incluídas, cada um com seus termos.',
    ),
    credits: both(
      'Hardware from ares (Near et al. and the ares team). bsnes, sp00nznet/snesrecomp, RetroPortingToolKit/snesrecomp and MAME are technical references only. Gothicvania homebrew by Tom D, with CC0 art adapted from ansimuz.',
      'Hardware do ares (Near et al. e equipe do ares). bsnes, sp00nznet/snesrecomp, RetroPortingToolKit/snesrecomp e MAME são apenas referências técnicas. Homebrew Gothicvania de Tom D, com arte CC0 adaptada de ansimuz.',
    ),
  },

  {
    slug: 'psp-native',
    name: 'psp-native',
    console: 'PSP',
    maker: 'Sony',
    year: 2004,
    silicon: 'Allegrex (MIPS32) + VFPU · Media Engine · GE',
    isa: 'MIPS',
    accent: '#f472b6',
    accentSoft: '#6e2450',
    tagline: both(
      'Offline Allegrex and VFPU recompilation with an integrated PSP runtime.',
      'Recompilação offline de Allegrex e VFPU com runtime integrado do PSP.',
    ),
    summary: both(
      'Translates original PSP modules ahead of time with a pinned MIT PSPRecomp core and runs them on one runtime with its own GE, audio, kernel and Memory Stick. The launcher installs the PSP system from your official 6.61 update file and starts the original XMB, which launches games and takes them back through the original HOME screen. LEGO Batman, GTA: Vice City Stories and God of War: Chains of Olympus have reached gameplay from it on Windows x64. The first public previews are out, and no game has been played to its end.',
      'Traduz antecipadamente os módulos originais do PSP com um núcleo PSPRecomp (MIT) em versão fixada e os executa num único runtime com GE, áudio, kernel e Memory Stick próprios. O launcher instala o sistema do PSP a partir do seu arquivo oficial de atualização 6.61 e inicia a XMB original, que abre os jogos e volta para ela pela tela HOME original. LEGO Batman, GTA: Vice City Stories e God of War: Chains of Olympus chegaram ao gameplay a partir dela no Windows x64. As primeiras previews públicas saíram, e nenhum jogo foi jogado até o fim.',
    ),
    reached: both(
      'Original 6.61 XMB → game → HOME → XMB; LEGO Batman, GTA: Vice City Stories and Chains of Olympus reach gameplay',
      'XMB 6.61 original → jogo → HOME → XMB; LEGO Batman, GTA: Vice City Stories e Chains of Olympus chegam ao gameplay',
    ),
    tech: both('Allegrex/VFPU AOT · PSPRecomp core · software GE · Qt launcher', 'AOT Allegrex/VFPU · núcleo PSPRecomp · GE em software · launcher Qt'),
    status: { label: both('Experimental · technical preview', 'Experimental · preview técnica'), tone: 'release' },
    stage: {
      release: { en: '0.53.3-preview.1 (28 Dec) only adds missing Windows icon sizes to 0.53.2. There are packages for Windows, Linux and macOS on x64 and ARM64, and the launcher installs the tools a preparation needs. CI installed each package, then prepared and ran the project’s own test module. On Windows x64, the same code took God of War: Ghost of Sparta from the original XMB to its first scene. Results with other games come from earlier builds.', pt: 'A 0.53.3-preview.1 (28/12) só acrescenta tamanhos de ícone que faltavam no Windows em relação à 0.53.2. Há pacotes para Windows, Linux e macOS em x64 e ARM64, e o launcher instala as ferramentas que a preparação exige. A CI instalou cada pacote e depois preparou e rodou o módulo de teste do próprio projeto. No Windows x64, o mesmo código levou God of War: Ghost of Sparta da XMB original até a primeira cena. Os resultados com outros jogos vêm de builds anteriores.' },
      main: { en: 'On Windows x64, the original 6.61 XMB starts from an official update file and launches LEGO Batman, Chains of Olympus, Ghost of Sparta and GTA: Vice City Stories, which return through the original HOME screen. The first 27 seconds of LEGO Batman’s Chemical Works held 29–31 fps with a Release preparation. On main, the PSP-2000, PSP-3000 and PSP Street also open their own XMB, start LEGO Batman and return from it. The PSP Go opens its XMB, but starts no games from it. Also on main, the opening fight of Ghost of Sparta went from 35–39 to 77–83 drawn frames per second. On Linux x64, the XMB reached Initial Setup at 60 frames per second and LEGO Batman played its opening movie.', pt: 'No Windows x64, a XMB 6.61 original inicia a partir de um arquivo oficial de atualização e abre LEGO Batman, Chains of Olympus, Ghost of Sparta e GTA: Vice City Stories, que voltam pela tela HOME original. Os primeiros 27 segundos de Chemical Works em LEGO Batman ficaram em 29–31 fps com uma preparação Release. Na main, o PSP-2000, o PSP-3000 e o PSP Street também abrem a própria XMB, iniciam LEGO Batman e voltam dele. O PSP Go abre a XMB dele, mas não inicia jogos por ela. Também na main, a luta de abertura de Ghost of Sparta passou de 35–39 para 77–83 quadros desenhados por segundo. No Linux x64, a XMB chegou à Configuração Inicial a 60 quadros por segundo e LEGO Batman tocou o vídeo de abertura.' },
      research: { en: 'A complete game, long hand-played sessions, a POWER ON boot and starting games on the PSP Go. On Linux and macOS, saving through the original dialog and protected disc files are not available yet. macOS and both ARM64 systems have only run automated tests.', pt: 'Um jogo completo, sessões longas jogadas à mão, o boot por POWER ON e iniciar jogos no PSP Go. No Linux e no macOS, salvar pela caixa de diálogo original e arquivos protegidos do disco ainda não estão disponíveis. O macOS e os dois sistemas ARM64 só rodaram testes automatizados.' },
    },
    intro: [
      both(
        'psp-native prepares original PSP modules offline into compiled native code, with no JIT and no silent interpreter fallback; an unknown executable variant stops the session. The runtime implements the kernel, threads, GE display lists, audio, controls and a virtual Memory Stick for the PSP-1000 and, on main, for the other PSP models.',
        'O psp-native prepara offline os módulos originais do PSP em código nativo compilado, sem JIT e sem fallback silencioso para interpretador; uma variante de executável desconhecida interrompe a sessão. O runtime implementa kernel, threads, display lists do GE, áudio, controles e um Memory Stick virtual para o PSP-1000 e, na main, para os outros modelos de PSP.',
      ),
      both(
        'The launcher’s Start PSP goes straight into the original 6.61 system software, which shows the Sony Computer Entertainment opening, Initial Setup and the original XMB. Choosing Game → UMD starts the inserted disc, and the original HOME screen exits back to the XMB. This is not a POWER ON boot yet, and long hand-played sessions in that flow are unverified. The launcher manages content and never imitates the XMB.',
        'O Iniciar PSP do launcher entra direto no software de sistema 6.61 original, que mostra a abertura da Sony Computer Entertainment, a Configuração Inicial e a XMB original. Escolher Jogo → UMD inicia o disco inserido, e a tela HOME original volta para a XMB. Isso ainda não é um boot por POWER ON, e sessões longas jogadas à mão nesse fluxo não foram verificadas. O launcher gerencia o conteúdo e nunca imita a XMB.',
      ),
    ],
    goals: [
      both('POWER ON → original firmware → original XMB → game → HOME → original XMB.', 'POWER ON → firmware original → XMB original → jogo → HOME → XMB original.'),
      both('God of War: Chains of Olympus as the second game: its first-level combat runs in development builds, without saves and without sustained hand-played sessions.', 'God of War: Chains of Olympus como segundo jogo: o combate da primeira fase roda em builds de desenvolvimento, sem saves e sem sessões contínuas jogadas à mão.'),
      both('Save/reload and suspend/resume verified, and more games beyond LEGO Batman.', 'Save/reload e suspender/retomar verificados, e mais jogos além de LEGO Batman.'),
      both('More games on the PSP-2000, 3000 and Street, and games on the PSP Go.', 'Mais jogos no PSP-2000, 3000 e Street, e jogos no PSP Go.'),
      both('Games running on Linux and macOS, beyond the automated tests.', 'Jogos rodando no Linux e no macOS, além dos testes automatizados.'),
    ],
    pipeline: [
      {
        title: both('Import', 'Importar'),
        body: both('A UMD ISO, PBP, ELF or PRX you dumped yourself is identified without changing the original file.', 'Uma ISO de UMD, PBP, ELF ou PRX que você mesmo extraiu é identificada sem alterar o arquivo original.'),
      },
      {
        title: both('Prepare offline', 'Preparar offline'),
        body: both('Modules are extracted, analyzed, translated from Allegrex/VFPU and compiled with a pinned LLVM clang-cl. The first preparation of a large game can take hours; later ones reuse the verified result.', 'Os módulos são extraídos, analisados, traduzidos de Allegrex/VFPU e compilados com um clang-cl do LLVM fixado. A primeira preparação de um jogo grande pode levar horas; as seguintes reaproveitam o resultado verificado.'),
      },
      {
        title: both('Native session', 'Sessão nativa'),
        body: both('The GE runs display lists on its own thread with raster lanes beside the guest CPU. LGPL ATRAC decoding sits in a replaceable DLL.', 'O GE executa as display lists numa thread própria, com raster lanes ao lado da CPU do guest. A decodificação ATRAC (LGPL) fica numa DLL substituível.'),
      },
      {
        title: both('Stop on the unknown', 'Parar no desconhecido'),
        body: both('An unimplemented contract or an unknown code variant ends the session with its reason. Nothing is compiled during a session.', 'Um contrato não implementado ou uma variante de código desconhecida encerra a sessão com o motivo. Nada é compilado durante a sessão.'),
      },
    ],
    matrix: [
      {
        area: both('LEGO Batman (ULUS10380)', 'LEGO Batman (ULUS10380)'),
        done: both('Movies, menus and Gotham gameplay with sound, controls and grappling hook, from the original XMB. Chemical Works opening, first 27 s: 29–31 fps on a Ryzen 7 5700X3D with a Release preparation (0.49.8-preview.2 notes). Other levels were not measured with that version. On Linux x64 it played its opening movie at 30 pictures per second', 'Vídeos, menus e gameplay em Gotham com som, controles e gancho, a partir da XMB original. Abertura de Chemical Works, primeiros 27 s: 29–31 fps num Ryzen 7 5700X3D com preparação Release (notas da 0.49.8-preview.2). Outras fases não foram medidas nessa versão. No Linux x64, tocou o vídeo de abertura a 30 imagens por segundo'),
        next: both('Finishing the game, save/reload, full speed', 'Terminar o jogo, save/reload, velocidade total'),
      },
      {
        area: both('God of War (PSP)', 'God of War (PSP)'),
        done: both('Chains of Olympus (UCUS98653, USA 1.00), encrypted EBOOT prepared offline with an optional tool you supply. Direct boot (13 Dec): a 345-second run reached The Shores of Attica, combat and the red-orb tutorial at 4–5 changed frames per second. Started from the XMB in development, that combat measured 26.7 presented frames per second on 16 Dec and 30.4 on 18 Dec (each frame one GE list; medians over game seconds 180–260 of three interleaved runs). Ghost of Sparta goes from the original XMB and New Game to its first scene on the ship (22 Dec); returning through HOME was checked on 20 Dec', 'Chains of Olympus (UCUS98653, USA 1.00), EBOOT criptografado preparado offline com uma ferramenta opcional fornecida por você. Boot direto (13/12): uma execução de 345 segundos chegou a The Shores of Attica, ao combate e ao tutorial de orbes vermelhas a 4–5 quadros alterados por segundo. Iniciado pela XMB em desenvolvimento, esse combate mediu 26,7 quadros apresentados por segundo em 16/12 e 30,4 em 18/12 (cada quadro uma lista do GE; medianas dos segundos 180–260 de jogo em três execuções intercaladas). Ghost of Sparta vai da XMB original e do New Game até a primeira cena, no navio (22/12); a volta pelo HOME foi conferida em 20/12'),
        next: both('Sustained hand-played sessions, saving and loading, the rest of both games', 'Sessões contínuas jogadas à mão, salvar e carregar, o resto dos dois jogos'),
      },
      {
        area: both('Firmware and XMB', 'Firmware e XMB'),
        done: both('The launcher installs the PSP system from the official PSP-1000/2000/3000 6.61 update and starts the original XMB: opening, Initial Setup, navigation with the original sounds, launching games and the original HOME screen returning to it. On Linux x64 it reached the Initial Setup screen', 'O launcher instala o sistema do PSP a partir da atualização oficial 6.61 do PSP-1000/2000/3000 e inicia a XMB original: abertura, Configuração Inicial, navegação com os sons originais, abertura de jogos e a tela HOME original voltando para ela. No Linux x64, chegou à tela de Configuração Inicial'),
        next: both('POWER ON from reset; the full XMB → game → HOME → XMB acceptance with save reload across two cycles and an application restart', 'POWER ON a partir do reset; o aceite completo XMB → jogo → HOME → XMB com recarga de save em dois ciclos e reinício do aplicativo'),
      },
      {
        area: both('Models', 'Modelos'),
        done: both('PSP-1000. On main, the PSP-2000, PSP-3000 and PSP Street also start LEGO Batman from their own XMB, and the PSP Go opens its XMB', 'PSP-1000. Na main, o PSP-2000, o PSP-3000 e o PSP Street também iniciam LEGO Batman pela própria XMB, e o PSP Go abre a dele'),
        next: both('Other games on the new models; starting games on the PSP Go', 'Outros jogos nos modelos novos; iniciar jogos no PSP Go'),
      },
      {
        area: both('Release', 'Release'),
        done: both('Technical previews for Windows, Linux and macOS on x64 and ARM64: Qt launcher, Install tools, disc library and saves. CI installed every package and ran the project’s own test module; the Linux ones on a clean Debian 13', 'Prévias técnicas para Windows, Linux e macOS em x64 e ARM64: launcher Qt, Instalar ferramentas, biblioteca de discos e saves. A CI instalou cada pacote e rodou o módulo de teste do próprio projeto; os de Linux num Debian 13 limpo'),
        next: both('More games run with the published version; notarized macOS app', 'Mais jogos executados com a versão publicada; app de macOS notarizado'),
      },
      {
        area: both('GTA: Vice City Stories', 'GTA: Vice City Stories'),
        done: both('Development, 21 Dec: boots from the original XMB, renders its 3D opening scene, answers input in its pause menu, and saved and loaded its game through the original savedata dialog after a restart. That dialog needs a reference tool you build and register yourself', 'Desenvolvimento, 21/12: inicia pela XMB original, renderiza a cena de abertura em 3D, responde à entrada no menu de pausa e salvou e carregou o jogo pela caixa de diálogo original de savedata depois de reiniciar. Essa caixa precisa de uma ferramenta de referência que você mesmo compila e registra'),
        next: both('A long hand-played session, and saves certified to load on a real PSP', 'Uma sessão longa jogada à mão, e saves certificados para carregar num PSP real'),
      },
    ],
    highlights: [
      { date: '2026-12-30', text: both('On main, the original XMB runs on the PSP-2000, PSP-3000, PSP Go and PSP Street, and every XMB menu opens, including Music, Video and the browser.', 'Na main, a XMB original roda no PSP-2000, PSP-3000, PSP Go e PSP Street, e todos os menus da XMB abrem, incluindo Música, Vídeo e o navegador.') },
      { date: '2026-12-29', text: both('On main, common 3D shapes draw four pixels at a time, which about doubled the speed of the opening fight in Ghost of Sparta. RetroAchievements also enters Linux and macOS builds.', 'Na main, as formas 3D comuns são desenhadas quatro pixels por vez, o que quase dobrou a velocidade da luta de abertura de Ghost of Sparta. O RetroAchievements também entra nos builds para Linux e macOS.') },
      { date: '2026-12-22', text: both('Technical previews for six systems, up to 0.53.2-preview.1. The launcher installs the preparation tools, and Linux and macOS decode H.264 movies. God of War: Ghost of Sparta now finishes preparing and reaches its first scene.', 'Previews técnicas para seis sistemas, até a 0.53.2-preview.1. O launcher instala as ferramentas de preparação, e Linux e macOS decodificam vídeos H.264. God of War: Ghost of Sparta agora termina a preparação e chega à primeira cena.') },
      { date: '2026-12-21', text: both('The launcher installs the PSP system from the official 6.61 update file, so an extracted flash0 is no longer needed. Sessions now run on Linux, macOS and Windows ARM64 too; on Linux x64 the original XMB reached Initial Setup.', 'O launcher instala o sistema do PSP a partir do arquivo oficial de atualização 6.61, então não é mais preciso ter um flash0 extraído. As sessões agora também rodam no Linux, no macOS e no Windows ARM64; no Linux x64, a XMB original chegou à Configuração Inicial.') },
      { date: '2026-12-21', text: both('GTA: Vice City Stories boots from the original XMB and saves and loads through the original savedata dialog. Preparation now compiles with a pinned LLVM clang-cl.', 'GTA: Vice City Stories inicia pela XMB original e salva e carrega pela caixa de diálogo original de savedata. A preparação agora compila com um clang-cl do LLVM fixado.') },
      { date: '2026-12-20', text: both('The launcher’s Start PSP boots the original XMB with a disc, and R3 sends HOME on XInput controllers. Ghost of Sparta launches from the XMB and returns through HOME.', 'O Start PSP do launcher inicia a XMB original com um disco, e o R3 envia HOME em controles XInput. Ghost of Sparta abre pela XMB e volta pelo HOME.') },
      { date: '2026-12-16', text: both('New software GE: Chains of Olympus combat from the XMB went from 14.4 to 26.7 GE lists per second, one list per presented frame, as medians over game seconds 180–260. The HOME cycle passed again.', 'Novo GE em software: o combate de Chains of Olympus iniciado pela XMB passou de 14,4 para 26,7 listas do GE por segundo, uma lista por quadro apresentado, como medianas dos segundos 180–260 de jogo. O ciclo HOME passou de novo.') },
      { date: '2026-12-15', text: both('The original 6.61 XMB, started through the developer direct-VSH probe, launches Chains of Olympus, and the original HOME screen exits back to it; three launches and two exits ran in one process.', 'A XMB 6.61 original, iniciada pela sonda de desenvolvedor direto no VSH, abre Chains of Olympus, e a tela HOME original volta para ela; três inícios e duas saídas rodaram num único processo.') },
      {
        date: '2026-12-14',
        text: both('The original 6.61 VSH boots: its 14 flash modules start as native DLLs and the Sony Computer Entertainment opening plays with ATRAC3plus sound. It stops at the Media Engine video codec, so there is no XMB yet. The original savedata utility also saved and reloaded on a disposable Memory Stick.', 'O VSH 6.61 original inicia: os 14 módulos da flash sobem como DLLs nativas e a abertura da Sony Computer Entertainment toca com som ATRAC3plus. Ele para no codec de vídeo do Media Engine, então ainda não há XMB. O utilitário de savedata original também salvou e recarregou num Memory Stick descartável.'),
      },
      {
        date: '2026-12-13',
        text: both('God of War: Chains of Olympus became the second game. Its encrypted EBOOT is prepared offline by an optional, hash-checked external tool that psp-native neither downloads nor bundles. A 345-second run went from the original menu into The Shores of Attica, with combat and the red-orb tutorial at 4–5 changed frames per second.', 'God of War: Chains of Olympus virou o segundo jogo. O EBOOT criptografado é preparado offline por uma ferramenta externa opcional, verificada por hash, que o psp-native não baixa nem inclui. Uma execução de 345 segundos foi do menu original até The Shores of Attica, com combate e o tutorial dos orbes vermelhos a 4–5 quadros alterados por segundo.'),
      },
      {
        date: '2026-12-13',
        text: both('Shared runtime work for more games: firmware-style kernel imports, read-only system settings, protected PGD reads, SAS/VAG audio fixes and a faster default build that picks a verified Release or Diagnostic library automatically.', 'Trabalho no runtime compartilhado para mais jogos: imports de kernel no estilo do firmware, configurações de sistema somente leitura, leitura de PGD protegido, correções de áudio SAS/VAG e um build padrão mais rápido, que escolhe sozinho uma biblioteca Release ou Diagnostic verificada.'),
      },
      {
        date: '2026-12-10',
        text: both('Qt desktop launcher and one-version CLI automation for import, preparation and sessions; Windows x64 preview packaging added.', 'Launcher Qt de desktop e automação na CLI para importação, preparação e sessões; empacotamento de preview para Windows x64 adicionado.'),
      },
      {
        date: '2026-12-09',
        text: both('GE display lists now run on their own thread beside the guest, with batched transforms on raster lanes. The maintainer confirmed the grappling hook in LEGO Batman.', 'As display lists do GE agora rodam numa thread própria ao lado do guest, com transformações em lote nas raster lanes. O mantenedor confirmou o gancho em LEGO Batman.'),
      },
      {
        date: '2026-12-08',
        text: both('LEGO Batman reaches the first playable Gotham street with its original HUD and characters; the maintainer confirmed gameplay, at first very slow.', 'LEGO Batman chega à primeira rua jogável de Gotham com HUD e personagens originais; o mantenedor confirmou o gameplay, no início muito lento.'),
      },
      {
        date: '2026-12-07',
        text: both('Repository published with the reference audit and architecture proposals.', 'Repositório publicado com a auditoria de referências e as propostas de arquitetura.'),
      },
    ],
    platforms: [
      { name: 'Windows x64', state: 'evidence', note: both('Original XMB and games in development builds', 'XMB original e jogos em builds de desenvolvimento') },
      { name: 'Linux x64', state: 'evidence', note: both('Original XMB and one opening movie; no gameplay', 'XMB original e um vídeo de abertura; sem gameplay') },
      { name: 'Windows ARM64', state: 'package', note: both('Automated tests only', 'Só testes automatizados') },
      { name: 'Linux ARM64', state: 'package', note: both('Automated tests only', 'Só testes automatizados') },
      { name: 'macOS Intel / Apple Silicon', state: 'package', note: both('Automated tests only', 'Só testes automatizados') },
    ],
    shots: [
      {
        id: 'lego-batman',
        kind: 'capture',
        title: both('LEGO Batman', 'LEGO Batman'),
        caption: both('On the streets of Gotham.', 'Nas ruas de Gotham.'),
      },
      {
        id: 'chains-of-olympus',
        kind: 'capture',
        title: both('God of War: Chains of Olympus', 'God of War: Chains of Olympus'),
        caption: both('The battle in Attica.', 'A batalha na Ática.'),
      },
    ],
    videos: [],
    bannerAlt: both('Official psp-native banner: concept art of a PSP handheld with an XMB-style screen; not a screenshot from psp-native.', 'Banner oficial do psp-native: arte conceitual de um portátil PSP com tela no estilo XMB; não é uma captura do psp-native.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Compatibility', 'Compatibilidade'), path: '#compatibility' },
      { label: both('Build from source', 'Compilar a partir do código'), path: '#build-from-source' },
      { label: both('Validation and evidence', 'Validação e evidências'), path: 'blob/main/docs/testing.md' },
      { label: both('Architecture', 'Arquitetura'), path: 'blob/main/docs/architecture.md' },
      { label: both('Reference audit', 'Auditoria de referências'), path: 'blob/main/docs/reference-audit.md' },
      { label: both('Third-party notices', 'Avisos de terceiros'), path: 'blob/main/THIRD_PARTY_NOTICES.md' },
    ],
    contributing: null,
    license: both(
      'Own code is BSD-3-Clause. The pinned PSPRecomp core is MIT; LGPL ATRAC files are built as a replaceable DLL. No firmware, games, keys or dumps are distributed.',
      'O código próprio é BSD-3-Clause. O núcleo PSPRecomp fixado é MIT; os arquivos ATRAC sob LGPL são compilados como uma DLL substituível. Nenhum firmware, jogo, chave ou dump é distribuído.',
    ),
    credits: both(
      'Built on the PSPRecomp core (MIT). PPSSPP, sp00nznet psprecomp, PSPSDK and pspautotests are references; PPSSPP’s GPL execution, HLE and GPU code is not integrated.',
      'Construído sobre o núcleo PSPRecomp (MIT). PPSSPP, sp00nznet psprecomp, PSPSDK e pspautotests são referências; o código GPL de execução, HLE e GPU do PPSSPP não é integrado.',
    ),
  },

  {
    slug: 'psvita-native',
    name: 'psvita-native',
    console: 'PS Vita',
    maker: 'Sony',
    year: 2011,
    silicon: 'Cortex-A9 ×4 (ARMv7-A) · SGX543MP4+ · GXM / USSE',
    isa: 'ARMv7',
    accent: '#fbbf24',
    accentSoft: '#6b4a0c',
    tagline: both(
      'Offline ARM/Thumb recompilation, with games started from the original LiveArea.',
      'Recompilação offline de ARM/Thumb, com jogos iniciados pela LiveArea original.',
    ),
    summary: both(
      'The original 3.74 shell shows its home screen and LiveArea and answers to touch. From there, your own copy of LEGO The Hobbit starts, saves and plays in its first level, mostly at 30 frames per second in tests on Windows. On main, God of War Collection and Bullet Girls 2 also reach gameplay. A technical preview is out for Windows x64.',
      'O shell 3.74 original mostra a tela inicial e a LiveArea e responde ao toque. A partir dali, a sua própria cópia de LEGO The Hobbit inicia, salva e roda na primeira fase, quase sempre a 30 quadros por segundo nos testes no Windows. Na main, God of War Collection e Bullet Girls 2 também chegam ao gameplay. Há uma prévia técnica para Windows x64.',
    ),
    reached: both(
      'LEGO The Hobbit, God of War Collection and Bullet Girls 2 in gameplay from the original LiveArea',
      'LEGO The Hobbit, God of War Collection e Bullet Girls 2 em gameplay pela LiveArea original',
    ),
    tech: both(
      'ARM/Thumb AOT · original SceLibKernel · GXM/USSE on Vulkan',
      'AOT ARM/Thumb · SceLibKernel original · GXM/USSE em Vulkan',
    ),
    status: { label: both('Experimental · technical preview', 'Experimental · prévia técnica'), tone: 'release' },
    stage: {
      release: { en: '0.278.0-preview.1 (28 Dec) for Windows x64. The original home screen now opens Trophies, Parental Controls, Content Manager and game manuals, more Settings pages work and the console can sleep. The launcher downloads its own tools, creates the console from Sony’s firmware files and installs your package. LEGO The Hobbit was tested in development builds, and no game test with this package is documented. The program is not signed.', pt: '0.278.0-preview.1 (28/12) para Windows x64. A tela inicial original agora abre Troféus, Controle dos Pais, Gerenciador de Conteúdo e os manuais dos jogos, mais páginas das Configurações funcionam e o console pode entrar em repouso. O launcher baixa as próprias ferramentas, cria o console a partir dos arquivos de firmware da Sony e instala o seu pacote. LEGO The Hobbit foi testado em builds de desenvolvimento, e não há teste de jogo documentado com este pacote. O programa não é assinado.' },
      main: { en: 'The original home screen now runs on a virtual PCH-2000 and a virtual PlayStation TV too, and LEGO The Hobbit reached its first level on both. God of War Collection starts either game from its own menu, and the first fight of each averaged 29.9 frames per second. With other programs using the processor, the same God of War II fight fell to 23. Bullet Girls 2 reached its first tutorial mission at 59.5 frames per second, saves by itself and resumes after the PS button. LEGO The Hobbit held 30 in one 150-second run of its first level. All runs used scripted input on Windows x64, and nobody has checked how the two new games sound.', pt: 'A tela inicial original agora também roda num PCH-2000 e num PlayStation TV virtuais, e LEGO The Hobbit chegou à primeira fase nos dois. God of War Collection inicia os dois jogos pelo próprio menu, e a primeira luta de cada um teve média de 29,9 quadros por segundo. Com outros programas usando o processador, a mesma luta de God of War II caiu para 23. Bullet Girls 2 chegou à primeira missão de tutorial a 59,5 quadros por segundo, salva sozinho e continua depois do botão PS. LEGO The Hobbit manteve 30 numa execução de 150 segundos da primeira fase. Todas as execuções usaram entrada roteirizada no Windows x64, e o som dos dois jogos novos não foi conferido.' },
      research: { en: 'The rest of these three games and any other retail game, a full power-on sequence, network services, a full session with a real controller, other models, and execution on macOS and ARM64.', pt: 'O resto desses três jogos e qualquer outro jogo comercial, a sequência completa de energização, serviços de rede, uma sessão completa com um controle real, outros modelos e execução no macOS e em ARM64.' },
    },
    intro: [
      both(
        'psvita-native prepares ARM/Thumb code offline from real entry points, exports and relocations, compiles it and runs it in one shared runtime. There is no runtime decoder, JIT or interpreter; unknown code stops explicitly. The original 3.74 SceLibKernel initializes and serves the homebrews through prepared native exports.',
        'O psvita-native prepara offline o código ARM/Thumb a partir de pontos de entrada, exports e relocações reais, compila e executa num único runtime compartilhado. Não há decodificador em tempo de execução, JIT nem interpretador; código desconhecido para explicitamente. O SceLibKernel 3.74 original inicializa e atende os homebrews por exports nativos preparados.',
      ),
      both(
        'The goal is POWER ON → original firmware → original LiveArea → game → PS button → LiveArea.',
        'O objetivo é POWER ON → firmware original → LiveArea original → jogo → botão PS → LiveArea.',
      ),
    ],
    goals: [
      both('Play the first retail game beyond its first level, and start others.', 'Avançar no primeiro jogo comercial além da primeira fase e iniciar outros.'),
      both('A full power-on sequence through the original firmware.', 'A sequência completa de energização pelo firmware original.'),
      both('Network services and the system applications that do not open yet.', 'Serviços de rede e os aplicativos do sistema que ainda não abrem.'),
      both('A full game session with a real controller and speakers.', 'Uma sessão completa de jogo com controle e alto-falantes reais.'),
      both('Finishing the first setup on the PlayStation TV, and macOS.', 'Concluir a primeira configuração no PlayStation TV, e macOS.'),
    ],
    pipeline: [
      {
        title: both('Import', 'Importar'),
        body: both('SELF files are identified by hash. Your own package is installed offline with its license file, and the launcher converts the firmware files you choose.', 'Arquivos SELF são identificados por hash. O seu próprio pacote é instalado offline com o arquivo de licença, e o launcher converte os arquivos de firmware que você escolher.'),
      },
      {
        title: both('Prepare from real entries', 'Preparar a partir de entradas reais'),
        body: both('Reachable ARM/Thumb code, relocations and imports are prepared offline and compiled with clang-cl. Missed indirect entries are added explicitly.', 'Código ARM/Thumb alcançável, relocações e imports são preparados offline e compilados com o clang-cl. Entradas indiretas que faltaram são adicionadas explicitamente.'),
      },
      {
        title: both('One runtime', 'Um runtime'),
        body: both('Threads, timers, registry, clock, IdStorage, media slots, framebuffer, audio and controls live in the same runtime the original kernel modules use.', 'Threads, timers, registro, relógio, IdStorage, slots de mídia, framebuffer, áudio e controles ficam no mesmo runtime usado pelos módulos originais do kernel.'),
      },
      {
        title: both('Stop and decide', 'Parar e decidir'),
        body: both('When original code needs something not modelled yet, the session stops and the gap becomes a written proposal.', 'Quando o código original precisa de algo ainda não modelado, a sessão para e a lacuna vira uma proposta por escrito.'),
      },
    ],
    matrix: [
      {
        area: both('VitaSDK ctrl and audio samples', 'Exemplos ctrl e audio do VitaSDK'),
        done: both('Unchanged homebrews: 960×544 pixels, replayed input, nonzero PCM; the maintainer heard the tone', 'Homebrews sem alterações: pixels 960×544, entrada reproduzida, PCM não nulo; o mantenedor ouviu o tom'),
        next: both('Physical controllers, other audio configurations, NGS', 'Controles físicos, outras configurações de áudio, NGS'),
      },
      {
        area: both('GXM / USSE', 'GXM / USSE'),
        done: both('Original USSE shaders are lowered offline to SPIR-V and drawn with Vulkan 1.3; the software renderer stays as the reference. In LEGO The Hobbit’s first level no draw was declined, where the software renderer showed about 5 frames per second', 'Os shaders USSE originais são convertidos offline para SPIR-V e desenhados com Vulkan 1.3; o renderizador em software continua como referência. Na primeira fase de LEGO The Hobbit nenhum desenho foi recusado, e o renderizador em software mostrava cerca de 5 quadros por segundo'),
        next: both('Other GPUs and other games', 'Outras GPUs e outros jogos'),
      },
      {
        area: both('Original 3.74 SceShell / LiveArea', 'SceShell / LiveArea 3.74 original'),
        done: both('InitialSetup from first to last page by touch, lock screen, home pages, LiveArea and Settings; the PS button suspends and resumes. Since 27 Dec: sleep and wake, the quick menu and almost every Settings page. Since 28 Dec: Trophies, Parental Controls up to its keypad, Content Manager and game manuals. System screens drew slowly with the software renderer (65 to 150 ms per frame)', 'InitialSetup da primeira à última página por toque, tela de bloqueio, páginas iniciais, LiveArea e Configurações; o botão PS suspende e retoma. Desde 27/12: repouso e despertar, o menu rápido e quase todas as páginas das Configurações. Desde 28/12: Troféus, Controle dos Pais até o teclado da senha, Gerenciador de Conteúdo e manuais dos jogos. As telas do sistema eram lentas no renderizador em software (65 a 150 ms por quadro)'),
        next: both('The Notifications page, the Browser and other system applications stop', 'A página de Notificações, o Browser e outros aplicativos do sistema param'),
      },
      {
        area: both('LEGO The Hobbit', 'LEGO The Hobbit'),
        done: both('LEGO The Hobbit (PCSB00503, 1.00), installed from your own package and license: logos, title, menu, save and reload, introduction video with sound, and the first level, The Mines of Erebor, with movement, attacks and camera under scripted input', 'LEGO The Hobbit (PCSB00503, 1.00), instalado a partir do seu próprio pacote e licença: logos, título, menu, salvar e recarregar, vídeo de introdução com som e a primeira fase, The Mines of Erebor, com movimento, ataques e câmera sob entrada roteirizada'),
        next: both('The rest of the game', 'O resto do jogo'),
      },
      {
        area: both('God of War Collection', 'God of War Collection'),
        done: both('Main, version 01.00 (PCSF00438): the menu starts God of War I and II, and both reach their first fight, with attacks and counted hits, at an average of 29.9 frames per second', 'Main, versão 01.00 (PCSF00438): o menu inicia God of War I e II, e os dois chegam à primeira luta, com ataques e golpes contados, a uma média de 29,9 quadros por segundo'),
        next: both('Videos, saves, sound and the rest of both games', 'Vídeos, saves, som e o resto dos dois jogos'),
      },
      {
        area: both('Bullet Girls 2', 'Bullet Girls 2'),
        done: both('Main, Japanese version (PCSG00568): title, menu, dialogues and the first tutorial mission, with walking, aiming and shooting; the automatic save is read in a new session', 'Main, versão japonesa (PCSG00568): título, menu, diálogos e a primeira missão de tutorial, com movimento, mira e tiro; o save automático é lido numa sessão nova'),
        next: both('Finishing the mission, later missions, trophies and network play', 'Terminar a missão, missões seguintes, troféus e jogo em rede'),
      },
      {
        area: both('Models and platforms', 'Modelos e plataformas'),
        done: both('PCH-1000. On main, also PCH-2000 and PlayStation TV, where LEGO The Hobbit reached its first level. Windows x64: published package, launcher, shell and game. Linux x64: the same path from the command line, in WSL with a software Vulkan driver', 'PCH-1000. Na main, também PCH-2000 e PlayStation TV, em que LEGO The Hobbit chegou à primeira fase. Windows x64: pacote publicado, launcher, shell e jogo. Linux x64: o mesmo caminho pela linha de comando, no WSL com um driver Vulkan em software'),
        next: both('First setup on the PlayStation TV, which shows 960×544; macOS and ARM64 only compile', 'Primeira configuração no PlayStation TV, que mostra 960×544; macOS e ARM64 só compilam'),
      },
      {
        area: both('Controllers', 'Controles'),
        done: both('Buttons and both sticks moved, fought and used objects in LEGO The Hobbit with a virtual controller; an 8BitDo controller was recognized', 'Os botões e os dois analógicos moveram, lutaram e usaram objetos em LEGO The Hobbit com um controle virtual; um controle 8BitDo foi reconhecido'),
        next: both('A full session with a real controller; remapping, rear touch and motion sensors', 'Uma sessão completa com um controle real; remapeamento, toque traseiro e sensores de movimento'),
      },
    ],
    highlights: [
      { date: '2026-12-29', text: both('On main, you can create a virtual PCH-2000 or PlayStation TV. LEGO The Hobbit starts from the original home screen of both and reaches its first level.', 'Na main, dá para criar um PCH-2000 ou um PlayStation TV virtual. LEGO The Hobbit inicia pela tela inicial original dos dois e chega à primeira fase.') },
      { date: '2026-12-29', text: both('On main, God of War Collection and Bullet Girls 2 reach gameplay from the original LiveArea.', 'Na main, God of War Collection e Bullet Girls 2 chegam ao gameplay pela LiveArea original.') },
      { date: '2026-12-28', text: both('0.278.0-preview.1: Trophies, Parental Controls, Content Manager and game manuals open from the original home screen.', '0.278.0-preview.1: Troféus, Controle dos Pais, Gerenciador de Conteúdo e manuais dos jogos abrem pela tela inicial original.') },
      { date: '2026-12-27', text: both('On main, the console sleeps and wakes, and almost every Settings page opens.', 'Na main, o console entra em repouso e desperta, e quase todas as páginas das Configurações abrem.') },
      { date: '2026-12-25', text: both('First release: technical preview 0.276.0-preview.1 for Windows x64, with game controllers and the analog sticks.', 'Primeira release: prévia técnica 0.276.0-preview.1 para Windows x64, com controles e os dois analógicos.') },
      { date: '2026-12-24', text: both('First retail game: LEGO The Hobbit starts from the original LiveArea and reaches its first level, with a new Vulkan renderer. The new launcher installs its own tools and guides the console setup.', 'Primeiro jogo comercial: LEGO The Hobbit inicia pela LiveArea original e chega à primeira fase, com um novo renderizador Vulkan. O novo launcher instala as próprias ferramentas e guia a preparação do console.') },
      { date: '2026-12-22', text: both('The original shell reaches its home screen and LiveArea, and the original Settings application opens, suspends with the PS button and resumes.', 'O shell original chega à tela inicial e à LiveArea, e o aplicativo original de Configurações abre, é suspenso pelo botão PS e retoma.') },
      { date: '2026-12-21', text: both('Three virtual user cores let InitialSetup’s fade advance, and the first-boot panel becomes faintly visible. The run then stops at a pre-installed app that is still encrypted.', 'Três núcleos virtuais de usuário fazem o fade do InitialSetup avançar, e o painel de primeira inicialização fica levemente visível. A execução para em seguida num app pré-instalado ainda criptografado.') },
      { date: '2026-12-21', text: both('A 3.74 boot ran 180 s without a stop: the Shell launched the original InitialSetup, which composed its first-boot screen behind a black fade cover. Nothing beyond the logo is visible yet.', 'Um boot do 3.74 rodou 180 s sem parar: o Shell iniciou o InitialSetup original, que compôs a tela de primeira inicialização atrás de uma cobertura preta de fade. Nada além do logo aparece ainda.') },
      { date: '2026-12-17', text: both('D41 approved: the firmware version comes from one word of your 3.74 PUP, checked against its version.txt. SNVS and other Syscon state are not imported.', 'D41 aprovada: a versão do firmware vem de uma palavra do seu PUP 3.74, conferida com o version.txt dele. SNVS e outros estados do Syscon não são importados.') },
      { date: '2026-12-15', text: both('The original 3.74 Shell draws its boot logo through its own shaders. LiveArea itself is still not drawn.', 'O Shell 3.74 original desenha o logo de inicialização pelos próprios shaders. A LiveArea em si ainda não é desenhada.') },
      {
        date: '2026-12-14',
        text: both('Decisions D22–D30 approved on 13–14 Dec: shared GXM synchronization and framebuffers, touch panel and touch state, AppMgr shell events, motion, HID, power notifications and read-only vs0 resources. The original Paf library now gets through those services, and the offline scan resolves more of its code without a larger budget. There is still no GXM draw and no LiveArea pixel.', 'Decisões D22–D30 aprovadas em 13 e 14/12: sincronização e framebuffers compartilhados do GXM, painel e estado de toque, eventos de Shell do AppMgr, movimento, HID, notificações de energia e recursos vs0 somente leitura. A biblioteca Paf original agora passa por esses serviços, e a varredura offline resolve mais código dela sem aumentar o limite. Ainda não há desenho no GXM nem pixel da LiveArea.'),
      },
      {
        date: '2026-12-13',
        text: both('Decisions D15–D21 approved and implemented. The original shell now registers with AppMgr, initializes GXM and runs its font code, stopping at the first unaudited kernel timer callback. Still no LiveArea pixels.', 'Decisões D15–D21 aprovadas e implementadas. O shell original agora se registra no AppMgr, inicializa o GXM e roda o código de fontes, parando no primeiro callback de timer do kernel ainda não auditado. Ainda sem pixels da LiveArea.'),
      },
      {
        date: '2026-12-13',
        text: both('More NEON and Thumb code translates offline: vector extracts, pair sums, matrix operations, reciprocal square roots and Thumb vtables. One original PAF matrix routine matched all 16 outputs on 128 inputs.', 'Mais código NEON e Thumb é traduzido offline: extrações de vetor, somas em pares, operações de matriz, raízes quadradas recíprocas e vtables Thumb. Uma rotina de matriz original do PAF bateu todas as 16 saídas em 128 entradas.'),
      },
      {
        date: '2026-12-10',
        text: both('External media slots and console partitions declared (D13, D14); SceShell now stops at its shell-process declaration, and D15 proposes the AppMgr application table.', 'Slots de mídia externa e partições do console declarados (D13, D14); o SceShell agora para na declaração do processo de shell, e a D15 propõe a tabela de aplicações do AppMgr.'),
      },
      {
        date: '2026-12-09',
        text: both('GXM scenes render through prepared original USSE programs; guest threads, kernel timers, a persistent registry, a battery-backed clock and IdStorage added.', 'Cenas GXM renderizam pelos programas USSE originais preparados; threads do guest, timers do kernel, registro persistente, relógio com bateria e IdStorage adicionados.'),
      },
      {
        date: '2026-12-07',
        text: both('Both VitaSDK samples finish their original shutdown with exit status zero; the original 3.74 SceLibKernel serves them through native exports.', 'Os dois exemplos do VitaSDK terminam o desligamento original com status de saída zero; o SceLibKernel 3.74 original os atende por exports nativos.'),
      },
      {
        date: '2026-12-07',
        text: both('Repository published with the reference audit; the maintainer approved decisions D1–D8.', 'Repositório publicado com a auditoria de referências; o mantenedor aprovou as decisões D1–D8.'),
      },
    ],
    platforms: [
      { name: 'Windows x64', state: 'evidence', note: both('Original shell and one retail game', 'Shell original e um jogo comercial') },
      { name: 'Linux x64', state: 'evidence', note: both('Built from source, in WSL, up to the level’s introduction video', 'Compilado a partir do código, no WSL, até o vídeo de introdução da fase') },
      { name: 'macOS, Linux ARM64, Windows ARM64', state: 'planned', note: both('Compiles; nothing executed', 'Compila; nada foi executado') },
    ],
    shots: [
      {
        id: 'lego-the-hobbit',
        kind: 'capture',
        title: both('LEGO The Hobbit', 'LEGO The Hobbit'),
        caption: both('Exploring the village.', 'Exploração da vila.'),
      },
      {
        id: 'home-screen',
        kind: 'capture',
        title: both('PS Vita home screen', 'Tela inicial do PS Vita'),
        caption: both('Original system app icons.', 'Ícones dos aplicativos originais do sistema.'),
      },
    ],
    videos: [],
    bannerAlt: both('Official psvita-native banner: concept art of a PS Vita handheld, an ARM chip and an offline AOT flow; not a screenshot of firmware, LiveArea or a game.', 'Banner oficial do psvita-native: arte conceitual de um portátil PS Vita, um chip ARM e um fluxo de AOT offline; não é uma captura de firmware, LiveArea ou jogo.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Compatibility and blockers', 'Compatibilidade e bloqueios'), path: 'blob/main/docs/compatibility.md' },
      { label: both('Download', 'Download'), path: '#download' },
      { label: both('Build and run', 'Build e execução'), path: '#build-and-run' },
      { label: both('Approved decisions', 'Decisões aprovadas'), path: 'blob/main/docs/architecture.md#approved-decisions' },
      { label: both('Testing', 'Testes'), path: 'blob/main/docs/testing.md' },
      { label: both('Reference audit', 'Auditoria de referências'), path: 'blob/main/docs/reference-audit.md' },
      { label: both('Third-party notices', 'Avisos de terceiros'), path: 'blob/main/THIRD_PARTY_NOTICES.md' },
    ],
    contributing: 'blob/main/CONTRIBUTING.md',
    license: both(
      'Own code and documentation are BSD-3-Clause. The ATRAC9 (MIT), H.264 (BSD) and AAC (Apache) decoders are included under their own licenses, and the launcher uses Qt 6 (LGPL-3.0). No firmware, games or keys are distributed.',
      'O código e a documentação próprios são BSD-3-Clause. Os decodificadores de ATRAC9 (MIT), H.264 (BSD) e AAC (Apache) vêm sob as próprias licenças, e o launcher usa o Qt 6 (LGPL-3.0). Nenhum firmware, jogo ou chave é distribuído.',
    ),
    credits: both(
      'Vita3K, vitarecomp, Project Nativ and VitaRT are technical references; VitaSDK samples (CC0) are the first test corpus.',
      'Vita3K, vitarecomp, Project Nativ e VitaRT são referências técnicas; os exemplos do VitaSDK (CC0) são o primeiro corpus de teste.',
    ),
  },

  {
    slug: 'n64-native',
    name: 'n64-native',
    console: 'Nintendo 64',
    maker: 'Nintendo',
    year: 1996,
    silicon: 'NEC VR4300 (MIPS III) · RCP: RSP + RDP',
    isa: 'MIPS',
    accent: '#a3e635',
    accentSoft: '#3f5a12',
    tagline: both(
      'Static MIPS recompilation for cartridges using their original boot code.',
      'Recompilação estática de MIPS com o código de inicialização original dos cartuchos.',
    ),
    summary: both(
      'CPU and RSP code is compiled offline with N64Recomp and runs on one independently written runtime, with the original RDP drawing through paraLLEl-RDP on Vulkan. Ocarina of Time, Star Fox 64 and Super Mario 64 kept 99 to 100% of console speed in windowed tests on 22 Dec, with sound and scripted input. There is little margin when other programs use the CPU, and a physical controller is not verified. The first alpha is out for Windows x64.',
      'O código da CPU e do RSP é compilado offline com o N64Recomp e roda num runtime escrito do zero, com o RDP original desenhando pelo paraLLEl-RDP em Vulkan. Ocarina of Time, Star Fox 64 e Super Mario 64 mantiveram 99 a 100% da velocidade do console em testes em janela em 22/12, com som e entrada roteirizada. Há pouca margem quando outros programas usam a CPU, e o controle físico não foi verificado. A primeira alpha saiu para Windows x64.',
    ),
    reached: both(
      'Ocarina of Time and Star Fox 64 at console speed in a window; Turok 3 Chapter 1',
      'Ocarina of Time e Star Fox 64 na velocidade do console em janela; Capítulo 1 de Turok 3',
    ),
    tech: both('N64Recomp offline AOT · RSP translated offline · paraLLEl-RDP on Vulkan · SDL', 'AOT offline com N64Recomp · RSP traduzido offline · paraLLEl-RDP em Vulkan · SDL'),
    status: { label: both('Experimental · alpha release', 'Experimental · release alpha'), tone: 'release' },
    stage: {
      release: { en: '0.26.1-alpha.1 (28 Dec), the first public package, is for Windows x64. It includes Python and the graphics shaders, and the launcher gets the other tools during the first preparation. Battery saves work, and RetroAchievements is optional. The graphics card must support direct host memory import. A test package prepared and started Super Mario 64 on 22 Dec; no game test with this one is documented.', pt: 'A 0.26.1-alpha.1 (28/12), primeiro pacote público, é para Windows x64. Já inclui o Python e os shaders gráficos, e o launcher obtém as outras ferramentas na primeira preparação. Os saves de bateria funcionam, e o RetroAchievements é opcional. A placa de vídeo precisa aceitar a importação direta de memória do host. Um pacote de teste preparou e iniciou Super Mario 64 em 22/12; não há teste de jogo documentado com este.' },
      main: { en: 'On an idle Ryzen 7 5700X3D with an RTX 4070, windowed runs with sound and scripted input held 100.0% speed in Ocarina of Time (6,000 fields) and Star Fox 64 (3,600), and 99.3% in Super Mario 64 (3,600). Ocarina of Time restores an in-game save in a new process, and Turok 3 reaches Chapter 1 headless. The launcher prepared and started Super Mario 64 from an extracted package.', pt: 'Num Ryzen 7 5700X3D ocioso com uma RTX 4070, execuções em janela com som e entrada roteirizada mantiveram 100,0% da velocidade em Ocarina of Time (6.000 campos) e Star Fox 64 (3.600), e 99,3% em Super Mario 64 (3.600). Ocarina of Time restaura num processo novo um save feito no jogo, e Turok 3 chega ao Capítulo 1 sem janela. O launcher preparou e iniciou Super Mario 64 a partir de um pacote extraído.' },
      research: { en: 'Speed under load: with other builds running, the same Ocarina of Time route fell to 84.4%, and to 43.8% in its heaviest part. Physical controllers, sound quality, long sessions and other cartridges are open.', pt: 'Velocidade com carga: com outras compilações rodando, a mesma rota de Ocarina of Time caiu para 84,4%, e para 43,8% no trecho mais pesado. Controles físicos, qualidade do som, sessões longas e outros cartuchos estão em aberto.' },
    },
    intro: [
      both(
        'n64-native aims at one shared ahead-of-time pipeline for Nintendo 64 software you supply: analyze the VR4300 code and data offline, compile verified functions for the PC and run them against a single compatibility runtime. It follows x360-native and the cartridge lifecycle used by megadrive-native and snes-native.',
        'O n64-native quer um único processo de recompilação antecipada (AOT) para software de Nintendo 64 fornecido por você: analisar offline o código e os dados do VR4300, compilar funções verificadas para o PC e executá-las com um único runtime de compatibilidade. Ele segue o x360-native e o ciclo de vida de cartucho usado pelo megadrive-native e pelo snes-native.',
      ),
      both(
        'The main decisions were approved on the first day: N64Recomp for offline compilation, an independently written BSD-3-Clause runtime with selective HLE, the cartridge’s own IPL3 for boot, offline translation of original RSP tasks and paraLLEl-RDP for original graphics. N64ModernRuntime is a behavioral reference only, and no GPL code enters the project.',
        'As decisões principais foram aprovadas já no primeiro dia: N64Recomp para a compilação offline, um runtime BSD-3-Clause escrito do zero com HLE seletivo, o IPL3 do próprio cartucho para o boot, tradução offline das tarefas originais do RSP e paraLLEl-RDP para os gráficos originais. O N64ModernRuntime serve só como referência de comportamento, e nenhum código GPL entra no projeto.',
      ),
      both(
        'Ocarina of Time is the first game to boot. With your own console’s IPL2 bytes and the cartridge’s IPL3, the CPU reaches the game after about 26 million instructions, and the Nintendo 64 logo matches its expected image byte for byte. No game-specific source, ELF or symbol map is used: code, including overlays loaded at different addresses, is found and compiled from the cartridge itself. Super Mario 64 was also imported, prepared and run from an extracted package.',
        'Ocarina of Time é o primeiro jogo a iniciar. Com os bytes do IPL2 do seu próprio console e o IPL3 do cartucho, a CPU chega ao jogo depois de cerca de 26 milhões de instruções, e o logo do Nintendo 64 bate byte a byte com a imagem esperada. Nenhum código-fonte, ELF ou mapa de símbolos do jogo é usado: o código, inclusive overlays carregados em endereços diferentes, é encontrado e compilado a partir do próprio cartucho. Super Mario 64 também foi importado, preparado e executado a partir de um pacote extraído.',
      ),
    ],
    goals: [
      both('More speed margin, so that other programs do not slow the game.', 'Mais margem de velocidade, para outros programas não deixarem o jogo lento.'),
      both('Controls and live audio checked on physical devices.', 'Controles e áudio ao vivo conferidos em dispositivos físicos.'),
      both('Reset, other revisions and other cartridges, each validated on its own.', 'Reset, outras revisões e outros cartuchos, cada um validado separadamente.'),
      both('An enhanced native renderer next to the original one, sharing memory, timing and saves.', 'Um renderizador nativo melhorado ao lado do original, compartilhando memória, timing e saves.'),
    ],
    pipeline: [
      {
        title: both('Catalog the cartridge', 'Catalogar o cartucho'),
        body: both('Z64, V64 and N64 byte orders are recognized by signature, normalized to big-endian and identified by SHA-256. Originals stay read-only.', 'As ordens de bytes Z64, V64 e N64 são reconhecidas pela assinatura, normalizadas para big-endian e identificadas por SHA-256. Os originais só são lidos.'),
      },
      {
        title: both('Prepare offline', 'Preparar offline'),
        body: both('CPU code is found from the cartridge and the modules it loads, without per-game configuration, then compiled by a pinned N64Recomp; RSP tasks are translated too. Code seen for the first time stops the run, gets prepared, and the next run starts over with it.', 'O código da CPU é encontrado a partir do cartucho e dos módulos que ele carrega, sem configuração por jogo, e compilado por um N64Recomp com versão fixada; as tarefas do RSP também são traduzidas. Código visto pela primeira vez interrompe a execução, é preparado, e a próxima execução recomeça com ele.'),
      },
      {
        title: both('One machine', 'Uma máquina'),
        body: both('A single machine model owns the bus, RDRAM, CPU and RSP state, DMA, interrupts, controller, audio and cartridge saves. The compiled code and any approved HLE see the same state.', 'Um único modelo de máquina é dono do barramento, da RDRAM, do estado da CPU e do RSP, de DMA, interrupções, controle, áudio e saves do cartucho. O código compilado e qualquer HLE aprovado veem o mesmo estado.'),
      },
      {
        title: both('Original graphics on Vulkan', 'Gráficos originais em Vulkan'),
        body: both('paraLLEl-RDP draws the original RDP commands on Vulkan from the same RDRAM the CPU uses, and the picture goes to an SDL window. An enhanced native renderer (RT64 is a candidate) is not chosen yet.', 'O paraLLEl-RDP desenha os comandos originais do RDP em Vulkan a partir da mesma RDRAM que a CPU usa, e a imagem vai para uma janela SDL. Um renderizador nativo melhorado (o RT64 é candidato) ainda não foi escolhido.'),
      },
    ],
    matrix: [
      {
        area: both('Cartridge inspection and catalog', 'Inspeção e catálogo de cartucho'),
        done: both('inspect, import and list: header fields, both SHA-256 digests and integrity-checked JSON records; no ROM copy is written', 'inspect, import e list: campos do cabeçalho, os dois SHA-256 e registros JSON com verificação de integridade; nenhuma cópia da ROM é gravada'),
        next: both('CRC verification, CIC identification, save type detection', 'Verificação de CRC, identificação do CIC, detecção do tipo de save'),
      },
      {
        area: both('Boot', 'Boot'),
        done: both('Ocarina of Time (CZLE revision 2): the original IPL3 reaches the game after about 26 million instructions; the Nintendo 64 logo matches its expected image', 'Ocarina of Time (CZLE revisão 2): o IPL3 original chega ao jogo depois de cerca de 26 milhões de instruções; o logo do Nintendo 64 bate com a imagem esperada'),
        next: both('Reset; other revisions. Super Mario 64 (rev 0) shows its title and Mario head screen, also in a window', 'Reset; outras revisões. Super Mario 64 (rev 0) mostra o título e a tela da cabeça do Mario, também numa janela'),
      },
      {
        area: both('Offline compiler', 'Compilador offline'),
        done: both('CPU and RSP code prepared from the cartridge alone, including overlays relocated to different addresses (25 CPU mappings on the longest route); replays match earlier runs instruction for instruction', 'Código da CPU e do RSP preparado só a partir do cartucho, inclusive overlays realocados em endereços diferentes (25 mapeamentos de CPU na rota mais longa); as repetições batem instrução por instrução com execuções anteriores'),
        next: both('Code that preparation did not find stops the session until you prepare again. Windows builds use only the pinned LLVM 23.1.7 since 22 Dec', 'Código que a preparação não encontrou para a sessão até você preparar de novo. No Windows, as compilações usam só o LLVM 23.1.7 fixado desde 22/12'),
      },
      {
        area: both('Picture, sound, input, saves', 'Imagem, som, controle, saves'),
        done: both('Title screen, file selection and save creation in an SDL window; 32 KiB SRAM written on exit; scripted input reached Link’s house over 19,800 video frames; a live session confirmed gamepad and audio', 'Tela de título, seleção de arquivo e criação de save numa janela SDL; 32 KiB de SRAM gravados ao sair; entrada roteirizada chegou à casa do Link em 19.800 quadros de vídeo; uma sessão ao vivo confirmou controle e áudio'),
        next: both('Longer sessions, sound quality and physical controllers', 'Sessões mais longas, qualidade do som e controles físicos'),
      },
      {
        area: both('Platforms', 'Plataformas'),
        done: both('Windows x64 with an RTX 4070: CLI, AOT, Vulkan RDP and SDL sessions; Linux x64 run locally under WSL with SRAM and EEPROM restart', 'Windows x64 com uma RTX 4070: CLI, AOT, RDP em Vulkan e sessões SDL; Linux x64 executado localmente no WSL com reinício de SRAM e EEPROM'),
        next: both('Windows ARM64, Linux and macOS: CI packages, runtime tests and save restarts pass on six targets, without game sessions; Steam Deck via Linux x64', 'Windows ARM64, Linux e macOS: pacotes de CI, testes de runtime e reinícios de save passam nos seis alvos, sem sessões de jogo; Steam Deck via Linux x64'),
      },
      {
        area: both('Star Fox 64 (NFXE)', 'Star Fox 64 (NFXE)'),
        done: both('Scripted input: the Corneria briefing, Mission 1, launch and flight with HUD and shield damage. In a window with sound, 3,600 fields ran at 100.0% speed on an idle PC and 81.9% with other builds running (22 Dec)', 'Entrada roteirizada: o briefing de Corneria, a Missão 1, a decolagem e o voo com HUD e dano no escudo. Numa janela com som, 3.600 campos rodaram a 100,0% da velocidade num PC ocioso e a 81,9% com outras compilações rodando (22/12)'),
        next: both('Physical controllers and longer play', 'Controles físicos e jogo mais longo'),
      },
      {
        area: both('Turok 3', 'Turok 3'),
        done: both('Development, 20 Dec: through the original menus to Chapter 1 with Danielle; headless with scripted input, first-person play, camera turns and axe swings', 'Desenvolvimento, 20/12: pelos menus originais até o Capítulo 1 com Danielle; sem janela e com entrada roteirizada, jogo em primeira pessoa, giro de câmera e golpes de machado'),
        next: both('Windowed play and physical controllers', 'Jogo em janela e controles físicos'),
      },
    ],
    highlights: [
      { date: '2026-12-29', text: both('On main, the launcher fetches missing covers and keeps them for offline use, and RetroAchievements also works in Linux and macOS builds.', 'Na main, o launcher busca as capas que faltam e as guarda para uso offline, e o RetroAchievements também entra nos builds para Linux e macOS.') },
      { date: '2026-12-28', text: both('First release: 0.26.1-alpha.1 for Windows x64, with a launcher that prepares and starts your own cartridges.', 'Primeira release: 0.26.1-alpha.1 para Windows x64, com um launcher que prepara e inicia os seus próprios cartuchos.') },
      { date: '2026-12-22', text: both('Ocarina of Time and Star Fox 64 hold full speed in a window on an idle PC.', 'Ocarina of Time e Star Fox 64 mantêm a velocidade total em janela num PC ocioso.') },
      { date: '2026-12-20', text: both('Turok 3 reaches Chapter 1 through its original menus, with first-person play under scripted input (headless). A Qt launcher replaces the Win32 one.', 'Turok 3 chega ao Capítulo 1 pelos menus originais, com jogo em primeira pessoa sob entrada roteirizada (sem janela). Um launcher Qt substitui o Win32.') },
      { date: '2026-12-18', text: both('Ocarina of Time saves in-game (“Game saved”) and a fresh process restores Link at home. Windowed A/B runs under heavy host load took 385–601 s for 331 s of console time: sustained real time is not established.', 'Ocarina of Time salva no jogo (“Game saved”) e um processo novo restaura o Link em casa. Execuções A/B em janela com muita carga no host levaram 385–601 s para 331 s de tempo do console: o tempo real sustentado não está comprovado.') },
      { date: '2026-12-17', text: both('Ocarina of Time in a window: 331.2 s for 330.9 s of console time; with competing workloads, 352.3 and 360.8 s. Windowed timing varies by up to 30% between runs.', 'Ocarina of Time numa janela: 331,2 s para 330,9 s de tempo do console; com outras cargas concorrentes, 352,3 e 360,8 s. O tempo em janela varia até 30% entre execuções.') },
      { date: '2026-12-15', text: both('Star Fox 64 reaches the Corneria flight headless with scripted input. Windowed play is unverified.', 'Star Fox 64 chega ao voo em Corneria sem janela, com entrada roteirizada. O jogo em janela não foi verificado.') },
      {
        date: '2026-12-14',
        text: both('The scripted route to Link’s house went from 1,103 to 692 seconds for 332 seconds of console time, about 48% of real speed. Waits on the RDP dropped from 413 to 19 seconds, and CPU, RSP, audio and save hashes still match. A live SDL session confirmed gamepad and audio. Super Mario 64 (rev 0) is the next cartridge and stops at a TLB instruction.', 'A rota roteirizada até a casa do Link caiu de 1.103 para 692 segundos para 332 segundos de tempo do console, cerca de 48% da velocidade real. As esperas pelo RDP caíram de 413 para 19 segundos, e os hashes de CPU, RSP, áudio e save continuam batendo. Uma sessão SDL ao vivo confirmou controle e áudio. Super Mario 64 (rev 0) é o próximo cartucho e para numa instrução de TLB.'),
      },
      {
        date: '2026-12-13',
        text: both('With scripted controller input, Ocarina of Time left the castle and reached Link’s house. Replays matched the earlier run through 19,800 video frames, including picture, audio and save hashes. It took 1,057 seconds for 332 seconds of console time, so it is not real time yet.', 'Com entrada de controle roteirizada, Ocarina of Time saiu do castelo e chegou à casa do Link. As repetições bateram com a execução anterior em 19.800 quadros de vídeo, inclusive os hashes de imagem, áudio e save. Levou 1.057 segundos para 332 segundos de tempo do console, então ainda não é tempo real.'),
      },
      {
        date: '2026-12-12',
        text: both('In an SDL window, Ocarina of Time shows its original title, accepts Start, opens file selection and creates a save through its own name-entry screen; the 32 KiB SRAM is written on exit.', 'Numa janela SDL, Ocarina of Time mostra o título original, aceita Start, abre a seleção de arquivo e cria um save pela própria tela de nome; os 32 KiB de SRAM são gravados ao sair.'),
      },
      {
        date: '2026-12-12',
        text: both('Ocarina of Time boots from its own IPL3; the Nintendo 64 logo appears and a headless run reaches the Hyrule Field title demo. Original RDP commands are drawn by paraLLEl-RDP on Vulkan.', 'Ocarina of Time inicia pelo próprio IPL3; o logo do Nintendo 64 aparece e uma execução sem janela chega à demonstração de título em Hyrule Field. Os comandos originais do RDP são desenhados pelo paraLLEl-RDP em Vulkan.'),
      },
      {
        date: '2026-12-12',
        text: both('Repository published with a cartridge catalog CLI; the architecture was approved the same day: N64Recomp offline, an independent BSD runtime, the original IPL3 for boot.', 'Repositório publicado com uma CLI de catálogo de cartuchos; a arquitetura foi aprovada no mesmo dia: N64Recomp offline, runtime BSD próprio e o IPL3 original para o boot.'),
      },
    ],
    platforms: [
      { name: 'Windows x64', state: 'evidence', note: both('Four games with scripted input, in development builds', 'Quatro jogos com entrada roteirizada, em builds de desenvolvimento') },
      { name: 'Windows ARM64', state: 'ci' },
      { name: 'Linux x64 / ARM64', state: 'ci' },
      { name: 'macOS Intel / Apple Silicon', state: 'ci' },
      { name: 'Steam Deck', state: 'planned', note: both('Via Linux x64; no device session yet', 'Via Linux x64; ainda sem sessão no aparelho') },
    ],
    shots: [
      {
        id: 'ocarina-of-time',
        kind: 'capture',
        title: both('Zelda: Ocarina of Time', 'Zelda: Ocarina of Time'),
        caption: both('Inside Link’s house.', 'Na casa do Link.'),
      },
      {
        id: 'launcher-library',
        kind: 'capture',
        title: both('Game library', 'Biblioteca de jogos'),
        caption: both('Nintendo 64 covers.', 'Capas de Nintendo 64.'),
      },
    ],
    videos: [],
    bannerAlt: both('Official n64-native banner: concept art of a Nintendo 64, MIPS and RSP code passing through static recompilation into native x86-64/ARM64 code; not a gameplay screenshot.', 'Banner oficial do n64-native: arte conceitual de um Nintendo 64 e de código MIPS e RSP passando pela recompilação estática até código nativo x86-64/ARM64; não é uma captura de gameplay.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Project status', 'Status do projeto'), path: 'blob/main/STATUS.md' },
      { label: both('Architecture and decisions', 'Arquitetura e decisões'), path: 'blob/main/docs/architecture.md' },
      { label: both('Build from source', 'Compilar a partir do código'), path: '#build-from-source' },
      { label: both('Run a cartridge', 'Executar um cartucho'), path: '#run-a-cartridge' },
      { label: both('Third-party notices', 'Avisos de terceiros'), path: 'blob/main/THIRD_PARTY_NOTICES.md' },
    ],
    contributing: 'blob/main/CONTRIBUTING.md',
    license: both(
      'BSD-3-Clause. The CLI has no third-party runtime dependency; the audited references are not bundled, and no game data or firmware is distributed.',
      'BSD-3-Clause. A CLI não tem dependências externas de runtime; as referências auditadas não vêm junto, e nenhum dado de jogo ou firmware é distribuído.',
    ),
    credits: both(
      'N64Recomp, N64ModernRuntime, RT64, RecompFrontend, Turok 2 Recompiled, Zelda64Recomp, ares, Mupen64Plus, paraLLEl-RDP/RSP, simple64 and libdragon were reviewed as references.',
      'N64Recomp, N64ModernRuntime, RT64, RecompFrontend, Turok 2 Recompiled, Zelda64Recomp, ares, Mupen64Plus, paraLLEl-RDP/RSP, simple64 e libdragon foram revisados como referências.',
    ),
  },
  {
    slug: 'ps1-native',
    name: 'ps1-native',
    console: 'PlayStation',
    maker: 'Sony',
    year: 1994,
    silicon: 'MIPS R3000A · GTE · GPU · SPU',
    isa: 'MIPS',
    accent: '#cbd5e1',
    accentSoft: '#3d4654',
    tagline: both(
      'Offline R3000A recompilation, with games started from the console’s original menu.',
      'Recompilação offline de R3000A, com jogos iniciados pelo menu original do console.',
    ),
    summary: both(
      'Its own translator turns your console’s firmware and discs into native code before they start, with no interpreter in the product. Crash Bandicoot, Tetris Plus, Stuart Little 2 and Driver 2 start from the original menu; only their first parts have been tried. The alpha for Windows, Linux and macOS now has widescreen, 60 and 120 FPS modes and DualShock sticks and vibration, and it brings its own compiler on Windows and Linux.',
      'Um tradutor próprio transforma o firmware e os discos do seu console em código nativo antes de iniciar, sem interpretador no produto. Crash Bandicoot, Tetris Plus, Stuart Little 2 e Driver 2 iniciam pelo menu original; só as primeiras partes foram testadas. A alpha para Windows, Linux e macOS agora tem widescreen, modos de 60 e 120 FPS e analógicos e vibração do DualShock, e já traz o compilador no Windows e no Linux.',
    ),
    reached: both(
      'Crash Bandicoot’s first level, Driver 2 in Chicago, Stuart Little 2’s training and Tetris Plus',
      'Primeira fase de Crash Bandicoot, Driver 2 em Chicago, treino de Stuart Little 2 e Tetris Plus',
    ),
    tech: both('R3000A AOT → C++ · GTE, GPU and SPU adapted from ares · SDL 3', 'AOT R3000A → C++ · GTE, GPU e SPU adaptados do ares · SDL 3'),
    status: { label: both('Experimental · alpha release', 'Experimental · release alpha'), tone: 'release' },
    stage: {
      release: { en: '0.12.0-alpha.1 (28 Dec) for Windows x64, Linux x64 and ARM64, and macOS on Apple silicon. It adds widescreen, 60 and 120 FPS modes, up to 16 times the resolution, smooth edges, DualShock sticks and vibration, and options for a faster disc drive and processor. These were tried in scripted runs on Windows x64 with one NVIDIA card. No game test with this package is documented, and none has run on Linux ARM64 or macOS. The programs are not signed.', pt: '0.12.0-alpha.1 (28/12) para Windows x64, Linux x64 e ARM64 e macOS em Apple Silicon. Traz widescreen, modos de 60 e 120 FPS, até 16 vezes a resolução, bordas suaves, analógicos e vibração do DualShock e opções de leitor de disco e processador mais rápidos. Tudo isso foi testado em execuções roteirizadas no Windows x64 com uma placa NVIDIA. Não há teste de jogo documentado com este pacote, e nenhum jogo rodou no Linux ARM64 ou no macOS. Os programas não são assinados.' },
      main: { en: 'Pictures made for 60 and 120 FPS no longer show stretched shapes in the measured scenes of Crash Bandicoot, Driver 2 and Stuart Little 2, though small holes can still appear. At 16 times the resolution, 16:9 and 120 FPS on an RTX 4070, Crash Bandicoot went from 59 to 117 pictures a second and Driver 2 from 60 to 119. The launcher gained casual RetroAchievements, not yet tried with a real account. In 16:9, some menu text is cut for a moment, and the new sides can show the background where the game draws no scenery.', pt: 'As imagens criadas para 60 e 120 FPS não mostram mais formas esticadas nas cenas medidas de Crash Bandicoot, Driver 2 e Stuart Little 2, embora pequenos buracos ainda possam aparecer. A 16 vezes a resolução, em 16:9 e 120 FPS numa RTX 4070, Crash Bandicoot passou de 59 para 117 imagens por segundo e Driver 2 de 60 para 119. O launcher ganhou RetroAchievements casual, ainda sem teste com uma conta real. Em 16:9, alguns textos de menu aparecem cortados por um instante, e as novas laterais podem mostrar o fundo onde o jogo não desenha cenário.' },
      research: { en: 'Playing any game to its end, European and Japanese games, and games that compress their code. Real gamepads, HDR screens and slower graphics cards have not been tried. Timing is approximate and has not been compared with a real console.', pt: 'Jogar qualquer jogo até o fim, jogos europeus e japoneses e jogos que comprimem o código. Controles reais, telas HDR e placas de vídeo mais lentas não foram testados. O timing é aproximado e não foi comparado com um console real.' },
    },
    intro: [
      both(
        'ps1-native translates the console’s R3000A code to C++ offline and compiles it into a native module. The PlayStation unpacks and loads programs into RAM while it runs, so each block is identified by its address and its exact bytes. Code that was never prepared stops the session, gets prepared and works on the next start.',
        'O ps1-native traduz offline o código R3000A do console para C++ e o compila num módulo nativo. O PlayStation descompacta e carrega programas na RAM enquanto roda, então cada bloco é identificado pelo endereço e pelos bytes exatos. Código que nunca foi preparado interrompe a sessão, é preparado e funciona no próximo início.',
      ),
      both(
        'Work starts from the original firmware instead of a replacement BIOS. The launcher adds your BIOS and games, prepares each one once and starts the console with or without a disc. In the original menu you can insert a disc, manage memory cards or open the CD Player.',
        'O trabalho parte do firmware original, e não de uma BIOS substituta. O launcher adiciona sua BIOS e seus jogos, prepara cada um uma única vez e liga o console com ou sem disco. No menu original dá para inserir um disco, gerenciar os memory cards ou abrir o CD Player.',
      ),
      both(
        'The Fidelity picture is the original one. Enhanced draws the game’s own commands again on your graphics card, at up to 16 times the resolution, with steady shapes and straight, smooth textures. A tube television effect works with either. A separate interpreter, used only in tests, matched the native code in all four games, over 6 billion instructions; it shares the device code, so this validates the translator.',
        'A imagem Fidelity é a original. A Enhanced desenha de novo os comandos do próprio jogo na sua placa de vídeo, a até 16 vezes a resolução, com formas estáveis e texturas retas e suaves. Um efeito de TV de tubo funciona com as duas. Um interpretador separado, usado só nos testes, bateu com o código nativo nos quatro jogos, em mais de 6 bilhões de instruções; ele usa o mesmo código de dispositivos, então isso valida o tradutor.',
      ),
    ],
    goals: [
      both('Play a game from start to end, with its saves.', 'Jogar um jogo do começo ao fim, com os saves.'),
      both('More games, including European and Japanese ones and those that compress their code.', 'Mais jogos, inclusive europeus e japoneses e os que comprimem o código.'),
      both('Sticks and vibration checked on real gamepads, and closer timing.', 'Analógicos e vibração conferidos em controles reais, e timing mais próximo do real.'),
      both('Games on Linux ARM64 and macOS, and Enhanced on a Linux graphics card.', 'Jogos no Linux ARM64 e no macOS, e a imagem Enhanced numa placa de vídeo no Linux.'),
    ],
    pipeline: [
      {
        title: both('Your own firmware and discs', 'Seu próprio firmware e discos'),
        body: both('You add a 512 KiB firmware image and the CUE sheet of a disc. Nothing from them is included or uploaded.', 'Você adiciona uma imagem de firmware de 512 KiB e o arquivo CUE de um disco. Nada deles é incluído nem enviado.'),
      },
      {
        title: both('Translate and compile', 'Traduzir e compilar'),
        body: both('The translator writes each R3000A block as a C++ function and Clang builds one shared library. Each firmware or game is prepared once, which takes one to two minutes.', 'O tradutor escreve cada bloco R3000A como uma função C++, e o Clang gera uma biblioteca compartilhada. Cada firmware ou jogo é preparado uma única vez, em um a dois minutos.'),
      },
      {
        title: both('Run from power-on', 'Rodar desde a energização'),
        body: both('A headless console runs from power-on, adds any block that was missing and repeats until the run completes.', 'Um console sem janela roda desde a energização, acrescenta os blocos que faltavam e repete até a execução terminar.'),
      },
      {
        title: both('Native session', 'Sessão nativa'),
        body: both('SDL 3 provides the window, sound, keyboard and gamepads. The runtime compares each block’s bytes with RAM before its first use.', 'O SDL 3 cuida da janela, do som, do teclado e dos gamepads. O runtime compara os bytes de cada bloco com a RAM antes do primeiro uso.'),
      },
    ],
    matrix: [
      {
        area: both('Original firmware', 'Firmware original'),
        done: both('All 13 images tried, from 1.0 to 4.5 A in US, European and Japanese versions: boot logo, menu, memory card screen and CD Player', 'As 13 imagens testadas, da 1.0 à 4.5 A, em versões americanas, europeias e japonesas: logo de inicialização, menu, tela de memory card e CD Player'),
        next: both('Saving, sound and the window on firmware other than 3.0 A', 'Saves, som e janela em firmwares além do 3.0 A'),
      },
      {
        area: both('Speed', 'Velocidade'),
        done: both('Crash Bandicoot in a window, 5,100 frames: 2.1 ms of work per frame on average, 7.3 ms at worst, at the console’s rate. The other three games averaged 2.6 to 3.2 ms from power-on', 'Crash Bandicoot numa janela, 5.100 quadros: 2,1 ms de trabalho por quadro em média, 7,3 ms no pior caso, no ritmo do console. Os outros três jogos ficaram em 2,6 a 3,2 ms em média desde a energização'),
        next: both('Longer sessions and slower PCs', 'Sessões mais longas e PCs mais lentos'),
      },
      {
        area: both('Translator', 'Tradutor'),
        done: both('Matched a test-only interpreter in the four games, over 6 billion instructions, and for 1,300 frames on each of the 13 firmware images', 'Bateu com um interpretador só de teste nos quatro jogos, em mais de 6 bilhões de instruções, e por 1.300 quadros em cada uma das 13 imagens de firmware'),
        next: both('Real instruction timing; games that compress their code', 'Timing real das instruções; jogos que comprimem o código'),
      },
      {
        area: both('Games', 'Jogos'),
        done: both('Crash Bandicoot: N. Sanity Beach played with the keyboard. Driver 2: Chicago, the first mission on foot and disc changes. Stuart Little 2: first training level. Tetris Plus: Classic mode, first Puzzle stage and saving. Opening videos and XA sound work', 'Crash Bandicoot: N. Sanity Beach jogada no teclado. Driver 2: Chicago, a primeira missão a pé e trocas de disco. Stuart Little 2: primeiro nível de treino. Tetris Plus: modo Classic, primeira fase de Puzzle e save. Vídeos de abertura e som XA funcionam'),
        next: both('The rest of each game; saving in Crash Bandicoot, Stuart Little 2 and Driver 2', 'O resto de cada jogo; saves em Crash Bandicoot, Stuart Little 2 e Driver 2'),
      },
      {
        area: both('Platforms', 'Plataformas'),
        done: both('Windows x64: the four games. Linux x64: the start of Crash Bandicoot, in WSL without a hardware GPU', 'Windows x64: os quatro jogos. Linux x64: o início de Crash Bandicoot, no WSL e sem GPU física'),
        next: both('Linux ARM64 and macOS: packages pass automated tests, with no game yet', 'Linux ARM64 e macOS: os pacotes passam nos testes automatizados, ainda sem jogo'),
      },
      {
        area: both('Enhanced picture and tube TV', 'Imagem Enhanced e TV de tubo'),
        done: both('2, 4, 8 or 16 times the resolution in 24-bit colour, with smooth textures and edges, tried on one NVIDIA card. Original frames and memory cards stayed identical with and without them. Composite and RGB cable effects. Also cleaner films, FSR 1, sharpness, glow and HDR', '2, 4, 8 ou 16 vezes a resolução em cor de 24 bits, com texturas e bordas suaves, testada numa placa NVIDIA. Os quadros originais e os memory cards ficaram idênticos com e sem elas. Efeitos de cabo composto e RGB. Também vídeos mais limpos, FSR 1, nitidez, brilho e HDR'),
        next: both('Slower graphics cards and a real HDR screen', 'Placas de vídeo mais lentas e uma tela HDR real'),
      },
      {
        area: both('Widescreen', 'Widescreen'),
        done: both('Off by default. Stuart Little 2 and Driver 2 draw the new sides themselves, and their letters and maps keep their proportions. Menus and films stay 4:3', 'Desligado por padrão. Stuart Little 2 e Driver 2 desenham eles mesmos as novas laterais, e as letras e os mapas mantêm a proporção. Menus e vídeos ficam em 4:3'),
        next: both('Games that draw only what a 4:3 screen shows, such as Crash Bandicoot', 'Jogos que só desenham o que cabe em 4:3, como Crash Bandicoot'),
      },
      {
        area: both('60 and 120 FPS', '60 e 120 FPS'),
        done: both('Off by default. Enhanced draws extra pictures between those of the game, which keeps its speed. At 120 in a window, Crash Bandicoot took 3.5 ms of work per frame on an RTX 4070', 'Desligado por padrão. A Enhanced desenha imagens extras entre as do jogo, que mantém a velocidade. A 120 em janela, Crash Bandicoot levou 3,5 ms de trabalho por quadro numa RTX 4070'),
        next: both('Other graphics cards, and Linux and macOS in a window', 'Outras placas de vídeo, e Linux e macOS em janela'),
      },
      {
        area: both('Controllers', 'Controles'),
        done: both('Two DualShocks with sticks and vibration, tried with virtual gamepads; a VS match in Tetris Plus ran with scripted input for both', 'Dois DualShock com analógicos e vibração, testados com controles virtuais; uma partida VS em Tetris Plus rodou com entrada roteirizada para os dois'),
        next: both('Real gamepads; Linux and macOS', 'Controles reais; Linux e macOS'),
      },
    ],
    highlights: [
      { date: '2026-12-29', text: both('On main, 120 FPS at 16 times the resolution is close to full speed on an RTX 4070, and the launcher has casual RetroAchievements.', 'Na main, 120 FPS a 16 vezes a resolução fica perto da velocidade total numa RTX 4070, e o launcher tem RetroAchievements casual.') },
      { date: '2026-12-28', text: both('0.12.0-alpha.1 adds widescreen, 60 and 120 FPS modes and DualShock support.', 'A 0.12.0-alpha.1 traz widescreen, modos de 60 e 120 FPS e suporte a DualShock.') },
      { date: '2026-12-27', text: both('On main: DualShock sticks and vibration, widescreen, smooth edges, and options for loading, processor speed and sound.', 'Na main: analógicos e vibração do DualShock, widescreen, bordas suaves e opções de carregamento, velocidade do processador e som.') },
      { date: '2026-12-25', text: both('0.1.0-alpha.2 adds a second controller and smooth textures in the Enhanced picture.', 'A 0.1.0-alpha.2 traz o segundo controle e texturas suaves na imagem Enhanced.') },
      { date: '2026-12-24', text: both('First release: 0.1.0-alpha.1 for Windows, Linux and macOS. Nothing else has to be installed on Windows and Linux. A tube television effect was added.', 'Primeira release: 0.1.0-alpha.1 para Windows, Linux e macOS. No Windows e no Linux não é preciso instalar mais nada. Entrou um efeito de TV de tubo.') },
      { date: '2026-12-22', text: both('First games: Crash Bandicoot, Tetris Plus, Stuart Little 2 and Driver 2 start from the original menu. A launcher and the Enhanced picture were added the same day.', 'Primeiros jogos: Crash Bandicoot, Tetris Plus, Stuart Little 2 e Driver 2 iniciam pelo menu original. No mesmo dia entraram o launcher e a imagem Enhanced.') },
      { date: '2026-12-22', text: both('The original console menu runs. Firmware from three regions shows its boot logo and main menu through offline-translated code, on Windows x64.', 'O menu original do console roda. Firmwares de três regiões mostram o logo de inicialização e o menu principal por código traduzido offline, no Windows x64.') },
      { date: '2026-12-20', text: both('Repository created, starting with read-only disc inspection for CUE/BIN and ISO images.', 'Repositório criado, começando pela inspeção somente leitura de discos em imagens CUE/BIN e ISO.') },
    ],
    platforms: [
      { name: 'Windows x64', state: 'evidence', note: both('Four games, in their first parts', 'Quatro jogos, nas primeiras partes') },
      { name: 'Linux x64', state: 'evidence', note: both('Start of Crash Bandicoot, in WSL', 'Início de Crash Bandicoot, no WSL') },
      { name: 'Linux ARM64', state: 'package', note: both('Automated tests only', 'Só testes automatizados') },
      { name: 'macOS Apple Silicon', state: 'package', note: both('Automated tests only', 'Só testes automatizados') },
    ],
    shots: [
      {
        id: 'driver-2',
        kind: 'capture',
        title: both('Driver 2', 'Driver 2'),
        caption: both('Four scenes in Enhanced widescreen mode.', 'Quatro cenas no modo Enhanced em tela ampla.'),
      },
    ],
    videos: [],
    bannerAlt: both('A PlayStation connected by light trails to a PC processor through the AOT compiler.', 'Um PlayStation ligado por trilhas de luz ao processador de um PC pelo compilador AOT.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Evidence and next test', 'Evidências e próximo teste'), path: 'blob/main/STATUS.md' },
      { label: both('Architecture', 'Arquitetura'), path: 'blob/main/docs/architecture.md' },
      { label: both('Install', 'Instalação'), path: '#install' },
      { label: both('Third-party notices', 'Avisos de terceiros'), path: 'blob/main/THIRD_PARTY_NOTICES.md' },
    ],
    contributing: null,
    license: both(
      'BSD-3-Clause. Parts of the GTE, GPU, SPU and device code are adapted from ares under the ISC license, and SDL 3 is under Zlib. The packages also include Dear ImGui, Noto fonts, Python and parts of LLVM under their own licenses. No firmware or game data is distributed.',
      'BSD-3-Clause. Partes do código de GTE, GPU, SPU e dispositivos são adaptadas do ares sob a licença ISC, e o SDL 3 usa a Zlib. Os pacotes também incluem Dear ImGui, fontes Noto, Python e partes do LLVM, sob as próprias licenças. Nenhum firmware ou dado de jogo é distribuído.',
    ),
    credits: both(
      'Hardware code adapted from ares. PS1Recomp, PSXRecomp, RecompOne and ps1-tests were reviewed as references and are not used.',
      'Código de hardware adaptado do ares. PS1Recomp, PSXRecomp, RecompOne e ps1-tests foram revisados como referências e não são usados.',
    ),
  },
  {
    slug: 'xbox-native',
    name: 'xbox-native',
    console: 'Xbox',
    maker: 'Microsoft',
    year: 2001,
    silicon: 'x86 · NV2A · MCPX',
    isa: 'x86',
    accent: '#c6f432',
    accentSoft: '#4c5f0a',
    tagline: both(
      'Offline x86 recompilation, already reaching the original dashboard.',
      'Recompilação offline de x86, que já chega à dashboard original.',
    ),
    summary: both(
      'Translates original Xbox executables to native code on your PC. In development builds on Windows x64, the original dashboard runs at about 56 to 60 fps, and Half-Life 2, Mortal Kombat: Shaolin Monks and Need for Speed Underground 2 reach gameplay from their own discs. The first preview is a command-line tool, slower than the current code. On main, the dashboard also starts a prepared game and comes back when you eject the disc.',
      'Traduz executáveis do Xbox original para código nativo no seu PC. Em builds de desenvolvimento no Windows x64, a dashboard original roda a cerca de 56 a 60 fps, e Half-Life 2, Mortal Kombat: Shaolin Monks e Need for Speed Underground 2 chegam ao gameplay a partir dos próprios discos. A primeira prévia é uma ferramenta de linha de comando, mais lenta que o código atual. Na main, a dashboard também inicia um jogo preparado e volta quando você ejeta o disco.',
    ),
    reached: both(
      'Original dashboard at 56–60 fps; Half-Life 2, Shaolin Monks and NFS Underground 2 in gameplay on main',
      'Dashboard original a 56–60 fps; Half-Life 2, Shaolin Monks e NFS Underground 2 em gameplay na main',
    ),
    tech: both('x86 AOT → C · xboxrecomp fork · Direct3D 11', 'AOT x86 → C · fork do xboxrecomp · Direct3D 11'),
    status: { label: both('Early development · technical preview', 'Desenvolvimento inicial · prévia técnica'), tone: 'release' },
    stage: {
      release: { en: '0.9.0-preview.1 (28 Dec) for Windows x64 is a command-line tool that inspects discs and executables and prepares them, with the translator and compiler included. With the code of this version, dashboards 4034, 4817 and 4920 reached their original menus, below real time, and 5659 still showed black frames. A disc reached its opening 3D scene and then stopped. This package has no graphical launcher.', pt: 'A 0.9.0-preview.1 (28/12) para Windows x64 é uma ferramenta de linha de comando que examina discos e executáveis e os prepara, já com o tradutor e o compilador. Com o código desta versão, as dashboards 4034, 4817 e 4920 chegaram aos menus originais, abaixo do tempo real, e a 5659 ainda mostrava quadros pretos. Um disco chegou à cena 3D de abertura e parou. Este pacote não tem launcher gráfico.' },
      main: { en: 'After the preview, a new graphics backend took dashboards 4817 and 5659 to their menus at about 56 to 60 fps. Half-Life 2 reached the train and answered to the camera, at 27 to 29 fps over 45 seconds. Mortal Kombat: Shaolin Monks reached controllable gameplay at about 53 fps, and Need for Speed Underground 2 reached a race at about 29 fps. Dashboards 4034, 4817, 4920 and 5659 start Half-Life 2 when its disc goes in and return when it is ejected. These were short runs with scripted input. A graphical launcher with a library and covers now exists and will come in the next packages.', pt: 'Depois da prévia, um novo backend gráfico levou as dashboards 4817 e 5659 aos menus a cerca de 56 a 60 fps. Half-Life 2 chegou ao trem e respondeu à câmera, a 27 a 29 fps durante 45 segundos. Mortal Kombat: Shaolin Monks chegou ao gameplay controlável a cerca de 53 fps, e Need for Speed Underground 2 chegou a uma corrida a cerca de 29 fps. As dashboards 4034, 4817, 4920 e 5659 iniciam Half-Life 2 quando o disco entra e voltam quando ele é ejetado. Foram execuções curtas, com entrada roteirizada. Já existe um launcher gráfico, com biblioteca e capas, que virá nos próximos pacotes.' },
      research: { en: 'Returning to the dashboard from a game’s own menu, full games, sound without gaps and even frame times. Nothing from the console runs on Linux or macOS.', pt: 'Voltar à dashboard pelo menu do próprio jogo, jogos completos, som sem falhas e tempos de quadro regulares. Nada do console roda no Linux ou no macOS.' },
    },
    intro: [
      both(
        'xbox-native aims to start games from the original Xbox dashboard, preserve saves and return to the same session. It follows the same structure as the other projects: code is prepared offline, and one shared runtime provides the rest of the console.',
        'O xbox-native quer iniciar os jogos pela dashboard original do Xbox, preservar os saves e voltar à mesma sessão. Ele segue a mesma estrutura dos outros projetos: o código é preparado offline, e um runtime compartilhado cuida do resto do console.',
      ),
      both(
        'Preparation reads your disc image or extracted folder, finds its code with short test runs and compiles it. Your originals are not changed. A finished preparation does not mean that the game is playable.',
        'A preparação lê a sua imagem de disco ou pasta extraída, encontra o código com execuções curtas de teste e o compila. Os seus originais não são alterados. Uma preparação concluída não significa que o jogo roda bem.',
      ),
    ],
    goals: [
      both('Return to the original dashboard from a game’s own menu, keeping the saves.', 'Voltar à dashboard original pelo menu do próprio jogo, mantendo os saves.'),
      both('Steadier frame times and sound without gaps.', 'Tempos de quadro mais estáveis e som sem falhas.'),
      both('Longer sessions and more games.', 'Sessões mais longas e mais jogos.'),
    ],
    pipeline: [
      {
        title: both('Inspect', 'Examinar'),
        body: both('inspect reads an XBE, a folder with default.xbe or an uncompressed XDVDFS image. identify gives the SHA-256 of the executable.', 'O inspect lê um XBE, uma pasta com default.xbe ou uma imagem XDVDFS sem compressão. O identify informa o SHA-256 do executável.'),
      },
      {
        title: both('Prepare offline', 'Preparar offline'),
        body: both('Every executable at the root of the disc is translated from x86 to C and compiled with the included Clang.', 'Cada executável na raiz do disco é traduzido de x86 para C e compilado com o Clang incluído.'),
      },
      {
        title: both('Run', 'Rodar'),
        body: both('run checks the computer, the runtime and the disc before it starts, and keeps saves apart from the originals.', 'O run confere o computador, o runtime e o disco antes de iniciar e guarda os saves separados dos originais.'),
      },
      {
        title: both('Quick reboot', 'Reinício rápido'),
        body: both('Many discs start one program from another. The runtime follows that restart and keeps the cache partition.', 'Muitos discos iniciam um programa a partir de outro. O runtime acompanha esse reinício e mantém a partição de cache.'),
      },
    ],
    matrix: [
      {
        area: both('Original dashboard', 'Dashboard original'),
        done: both('Development, Windows x64: 4817 and 5659 reach their menus and answer to scripted USB input, at about 56 to 60 fps', 'Desenvolvimento, Windows x64: a 4817 e a 5659 chegam aos menus e respondem à entrada USB roteirizada, a cerca de 56 a 60 fps'),
        next: both('Returning from a game’s own menu. Starting a game and ejecting it already work with Half-Life 2 on four dashboards', 'Voltar pelo menu do próprio jogo. Iniciar um jogo e ejetar já funcionam com Half-Life 2 em quatro dashboards'),
      },
      {
        area: both('Half-Life 2', 'Half-Life 2'),
        done: both('Development: from the disc’s own loader to the train, with camera input. Two 45-second runs measured 28.9 and 27.3 fps; a third fell to 17.1 during other builds', 'Desenvolvimento: do carregador do próprio disco até o trem, com controle da câmera. Duas execuções de 45 segundos mediram 28,9 e 27,3 fps; uma terceira caiu para 17,1 durante outras compilações'),
        next: both('Play beyond the opening', 'Jogar além da abertura'),
      },
      {
        area: both('Mortal Kombat: Shaolin Monks', 'Mortal Kombat: Shaolin Monks'),
        done: both('Development: controllable gameplay at about 53 fps over 30 seconds', 'Desenvolvimento: gameplay controlável a cerca de 53 fps durante 30 segundos'),
        next: both('Longer sessions', 'Sessões mais longas'),
      },
      {
        area: both('Need for Speed Underground 2', 'Need for Speed Underground 2'),
        done: both('Development: full menu and a race with steering and acceleration, 28.9 fps over 45 seconds', 'Desenvolvimento: menu completo e uma corrida com direção e aceleração, 28,9 fps durante 45 segundos'),
        next: both('Frame-time spikes and sound gaps', 'Picos no tempo de quadro e falhas no som'),
      },
      {
        area: both('Discs and system disks', 'Discos e discos do sistema'),
        done: both('XBE files, extracted games, uncompressed XDVDFS images and the dashboard inside a QCOW2 v3 disk', 'Arquivos XBE, jogos extraídos, imagens XDVDFS sem compressão e a dashboard dentro de um disco QCOW2 v3'),
        next: both('Encrypted or compressed disks are not supported', 'Discos criptografados ou comprimidos não são aceitos'),
      },
    ],
    highlights: [
      { date: '2026-12-30', text: both('On main, four original dashboards start Half-Life 2 from its disc and come back when it is ejected. The keyboard now works as the first controller.', 'Na main, quatro dashboards originais iniciam Half-Life 2 pelo disco e voltam quando ele é ejetado. O teclado agora funciona como o primeiro controle.') },
      { date: '2026-12-29', text: both('On main: a graphical launcher that keeps your library, fetches covers, prepares games and starts them.', 'Na main: um launcher gráfico que guarda a biblioteca, busca capas, prepara os jogos e os inicia.') },
      { date: '2026-12-28', text: both('First release: 0.9.0-preview.1, a command-line tool for Windows x64. Later the same day, on main, the dashboard reached 56 to 60 fps and three games reached gameplay.', 'Primeira release: 0.9.0-preview.1, ferramenta de linha de comando para Windows x64. No mesmo dia, na main, a dashboard chegou a 56 a 60 fps e três jogos chegaram ao gameplay.') },
      { date: '2026-12-27', text: both('Repository created. By the end of the day, original system software was starting through offline-translated code.', 'Repositório criado. No fim do dia, software original do sistema já iniciava por código traduzido offline.') },
    ],
    platforms: [
      { name: 'Windows x64', state: 'evidence', note: both('Dashboard and three games in development builds', 'Dashboard e três jogos em builds de desenvolvimento') },
      { name: 'Linux / macOS', state: 'ci', note: both('Automated tests of the inspection tool only', 'Só testes automatizados da ferramenta de inspeção') },
    ],
    shots: [
      {
        id: 'half-life-2-train',
        kind: 'capture',
        title: both('Half-Life 2', 'Half-Life 2'),
        caption: both('Train to City 17.', 'Trem para a Cidade 17.'),
      },
      {
        id: 'underground-2-race',
        kind: 'capture',
        title: both('Need for Speed Underground 2', 'Need for Speed Underground 2'),
        caption: both('Night race through the city.', 'Corrida noturna pela cidade.'),
      },
    ],
    videos: [],
    bannerAlt: both('An original Xbox and its controller beside the xbox-native name, in green light.', 'Um Xbox original e seu controle ao lado do nome xbox-native, em luz verde.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Development status', 'Estado do projeto'), path: 'blob/main/STATUS.md' },
      { label: both('Desktop launcher (README)', 'Launcher gráfico (README)'), path: '#desktop-launcher' },
    ],
    contributing: null,
    license: both('BSD-3-Clause. The translator and runtime from xboxrecomp keep their own terms and include LGPL components. No games, BIOS files or system software are distributed.', 'BSD-3-Clause. O tradutor e o runtime do xboxrecomp mantêm os próprios termos e incluem componentes LGPL. Nenhum jogo, BIOS ou software do sistema é distribuído.'),
    credits: both('Execution is based on xboxrecomp by sp00nznet, now through a fork by apexJCL.', 'A execução é baseada no xboxrecomp, de sp00nznet, agora por um fork de apexJCL.'),
  },
  {
    slug: 'nes-native',
    name: 'nes-native',
    console: 'NES',
    maker: 'Nintendo',
    year: 1983,
    silicon: '2A03 · PPU · APU',
    isa: '6502',
    accent: '#ff4d5a',
    accentSoft: '#6e141c',
    tagline: both('6502 code translated offline, on hardware from ares.', 'Código 6502 traduzido offline, sobre o hardware do ares.'),
    summary: both(
      'Translates NES and Famicom games to native code before launch and runs them on hardware from ares. On Windows x64, the first stages of Donkey Kong and Kirby’s Adventure run at 60 frames per second with sound and controls, and the Famicom Disk System starts from its original BIOS. There is no download yet: you build it from source.',
      'Traduz jogos de NES e Famicom para código nativo antes de iniciar e os roda sobre o hardware do ares. No Windows x64, as primeiras fases de Donkey Kong e Kirby’s Adventure rodam a 60 quadros por segundo, com som e controles, e o Famicom Disk System inicia pela BIOS original. Ainda não há download: é preciso compilar pelo código.',
    ),
    reached: both('First stages of Donkey Kong and Kirby’s Adventure; the Famicom Disk System BIOS starts', 'Primeiras fases de Donkey Kong e Kirby’s Adventure; a BIOS do Famicom Disk System inicia'),
    tech: both('6502 AOT → C++ · ares hardware', 'AOT 6502 → C++ · hardware do ares'),
    status: { label: both('Early development · source only', 'Desenvolvimento inicial · só pelo código'), tone: 'research' },
    stage: {
      release: null,
      main: { en: 'On Windows x64, Donkey Kong and Kirby’s Adventure reach their first stages from the launcher window at 60 frames per second, with sound and scripted controls. The Famicom Disk System BIOS starts and asks for a disk, as on the console.', pt: 'No Windows x64, Donkey Kong e Kirby’s Adventure chegam às primeiras fases na janela do jogo a 60 quadros por segundo, com som e controles roteirizados. A BIOS do Famicom Disk System inicia e pede um disco, como no console.' },
      research: { en: 'Commercial disks, complete games, other cartridge boards and sessions on Linux, macOS and ARM64.', pt: 'Discos comerciais, jogos completos, outras placas de cartucho e sessões no Linux, no macOS e em ARM64.' },
    },
    intro: [
      both('nes-native runs NES and Famicom cartridges, and the Famicom Disk System from its original BIOS. The game’s code is translated before launch, with no interpreter.', 'O nes-native roda cartuchos de NES e Famicom, e o Famicom Disk System pela BIOS original. O código do jogo é traduzido antes de iniciar, sem interpretador.'),
      both('Cartridges need no BIOS. Disks need your own disksys.rom. Saves and written disks are kept apart from your files.', 'Cartuchos não precisam de BIOS. Discos precisam do seu próprio disksys.rom. Saves e discos gravados ficam separados dos seus arquivos.'),
    ],
    goals: [
      both('Commercial Famicom Disk System disks.', 'Discos comerciais do Famicom Disk System.'),
      both('Cartridges with other boards.', 'Cartuchos com outras placas.'),
    ],
    pipeline: [
      {
        title: both('Import', 'Importar'),
        body: both('The launcher identifies .nes cartridges, .fds disks and the disk system BIOS. Your files are only read.', 'O launcher identifica cartuchos .nes, discos .fds e a BIOS do sistema de disco. Os seus arquivos são apenas lidos.'),
      },
      {
        title: both('Prepare offline', 'Preparar offline'),
        body: both('The first use of a game translates its 6502 code and compiles it.', 'O primeiro uso de um jogo traduz o código 6502 dele e o compila.'),
      },
      {
        title: both('Run', 'Rodar'),
        body: both('The native code runs with picture, sound, controls and saves on hardware from ares.', 'O código nativo roda com imagem, som, controles e saves sobre o hardware do ares.'),
      },
      {
        title: both('Stop and include', 'Parar e incluir'),
        body: both('If a game reaches code that was not prepared, the session stops and records it. Choosing Play again includes it.', 'Se um jogo chega a um código que não foi preparado, a sessão para e o registra. Clicar em Jogar de novo o inclui.'),
      },
    ],
    matrix: [
      {
        area: both('Kirby’s Adventure (USA, Rev 1)', 'Kirby’s Adventure (USA, Rev 1)'),
        done: both('Title, save menu and the first stage of Vegetable Valley with scripted input, at 60 frames per second. The first session stops once, and the next preparation fixes it', 'Título, menu de saves e a primeira fase de Vegetable Valley com entrada roteirizada, a 60 quadros por segundo. A primeira sessão para uma vez, e a preparação seguinte resolve'),
        next: both('The rest of the game', 'O resto do jogo'),
      },
      {
        area: both('Donkey Kong (World, Rev 1)', 'Donkey Kong (World, Rev 1)'),
        done: both('From the launcher: title and first stage, with movement and a barrel collision, at 60 frames per second', 'Pelo launcher: título e primeira fase, com movimento e colisão com um barril, a 60 quadros por segundo'),
        next: both('A complete game', 'Uma partida completa'),
      },
      {
        area: both('Famicom Disk System', 'Famicom Disk System'),
        done: both('The original BIOS starts, shows its screen asking for a disk and plays its sound. A disk made for the tests starts and changes sides', 'A BIOS original inicia, mostra a tela que pede um disco e toca o som dela. Um disco criado para os testes inicia e troca de lado'),
        next: both('Commercial disks', 'Discos comerciais'),
      },
      {
        area: both('Cartridge boards', 'Placas de cartucho'),
        done: both('NROM, MMC1 and MMC3 were tested, and battery saves work in the project’s own test', 'NROM, MMC1 e MMC3 foram testadas, e os saves por bateria funcionam no teste do próprio projeto'),
        next: both('Other boards. Files with a trainer, Vs. System and PlayChoice-10 are refused', 'Outras placas. Arquivos com trainer, Vs. System e PlayChoice-10 são recusados'),
      },
      {
        area: both('Launcher', 'Launcher'),
        done: both('Library with covers, Play, key settings, and Portuguese and English. XInput controllers work on Windows', 'Biblioteca com capas, Jogar, ajuste das teclas, e português e inglês. Controles XInput funcionam no Windows'),
        next: both('A package that runs outside the source folder, second controller and Zapper', 'Um pacote que rode fora da pasta do código, segundo controle e Zapper'),
      },
    ],
    highlights: [
      { date: '2027-01-02', text: both('NES games run for the first time: Donkey Kong and Kirby’s Adventure reach their first stages at 60 frames per second, and the Famicom Disk System starts from its original BIOS.', 'Jogos de NES rodam pela primeira vez: Donkey Kong e Kirby’s Adventure chegam às primeiras fases a 60 quadros por segundo, e o Famicom Disk System inicia pela BIOS original.') },
      { date: '2027-01-02', text: both('Repository created. The first launcher checks .nes files, and CI builds it for Windows, Linux and macOS.', 'Repositório criado. O primeiro launcher verifica arquivos .nes, e a CI o compila para Windows, Linux e macOS.') },
    ],
    platforms: [
      { name: 'Windows x64', state: 'evidence', note: both('Two games and the disk system BIOS', 'Dois jogos e a BIOS do sistema de disco') },
      { name: 'Windows ARM64', state: 'ci' },
      { name: 'Linux x64 / ARM64', state: 'ci' },
      { name: 'macOS 14.4+', state: 'ci', note: both('Intel and Apple silicon', 'Intel e Apple silicon') },
    ],
    shots: [
      {
        id: 'launcher-inspection',
        kind: 'capture',
        title: both('Launcher', 'Launcher'),
        caption: both('Library with test games made for the project, in Portuguese.', 'Biblioteca com jogos de teste criados para o projeto.'),
      },
    ],
    videos: [],
    bannerAlt: both('A Nintendo Entertainment System and its controller beside the nes-native name, in red light.', 'Um Nintendo Entertainment System e seu controle ao lado do nome nes-native, em luz vermelha.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Development status', 'Estado do projeto'), path: 'blob/main/STATUS.md' },
      { label: both('Build from source', 'Compilar a partir do código'), path: '#build-from-source' },
    ],
    contributing: null,
    license: both('BSD-3-Clause. Hardware code from ares is under the ISC license, and Qt keeps its own. No games, BIOS files or system software are included.', 'BSD-3-Clause. O código de hardware do ares usa a licença ISC, e o Qt tem licença própria. Nenhum jogo, BIOS ou software do sistema é incluído.'),
    credits: both('Hardware based on ares. Format reference: NESdev Wiki. Cover names from Libretro.', 'Hardware baseado no ares. Referência do formato: NESdev Wiki. Nomes das capas do Libretro.'),
  },
  {
    slug: 'dreamcast-native',
    name: 'dreamcast-native',
    console: 'Dreamcast',
    maker: 'Sega',
    year: 1998,
    silicon: 'SH-4 · PowerVR2 · AICA',
    isa: 'SH-4',
    accent: '#ff8a3d',
    accentSoft: '#7a3405',
    tagline: both('The original system and a first game, translated offline.', 'O sistema original e um primeiro jogo, traduzidos offline.'),
    summary: both(
      'Translates Dreamcast code to native code before launch. On Windows x64, the console’s original boot ROM starts with its animation and menu, and Rayman 2 runs from it, completes the first level and loads the second. There is no download yet: you build it from source.',
      'Traduz o código do Dreamcast para código nativo antes de iniciar. No Windows x64, a boot ROM original do console inicia com a animação e o menu, e Rayman 2 roda a partir dela, conclui a primeira fase e carrega a segunda. Ainda não há download: é preciso compilar pelo código.',
    ),
    reached: both('The original boot ROM starts; Rayman 2 completes its first level', 'A boot ROM original inicia; Rayman 2 conclui a primeira fase'),
    tech: both('SH-4 and ARM7 AOT → C++ · PowerVR2 on the processor', 'AOT SH-4 e ARM7 → C++ · PowerVR2 no processador'),
    status: { label: both('Early development · source only', 'Desenvolvimento inicial · só pelo código'), tone: 'research' },
    stage: {
      release: null,
      main: { en: 'On Windows x64, the original boot ROM shows its animation and menu and starts a disc. Rayman 2 makes a save on the VMU, completes the first level and loads the second, in a test with scripted input. The window holds 50 frames per second in 30-second runs. Nobody has listened to the sound yet.', pt: 'No Windows x64, a boot ROM original mostra a animação e o menu e inicia um disco. Rayman 2 cria um save no VMU, conclui a primeira fase e carrega a segunda, num teste com entrada roteirizada. A janela mantém 50 quadros por segundo em execuções de 30 segundos. Ninguém ouviu o som ainda.' },
      research: { en: 'Other games, a game played to its end, the sound, and sessions on Linux, macOS and ARM64.', pt: 'Outros jogos, um jogo até o fim, o som, e sessões no Linux, no macOS e em ARM64.' },
    },
    intro: [
      both('dreamcast-native starts the console’s original boot ROM, alone or with a disc. All the code is translated before the session, with no interpreter.', 'O dreamcast-native inicia a boot ROM original do console, sozinha ou com um disco. Todo o código é traduzido antes da sessão, sem interpretador.'),
      both('You need dc_boot.bin and dc_flash.bin from your own console. Both are only read: the clock, settings and VMU saves of a session are kept apart.', 'Você precisa do dc_boot.bin e do dc_flash.bin do seu próprio console. Os dois são apenas lidos: o relógio, os ajustes e os saves do VMU da sessão ficam separados.'),
    ],
    goals: [
      both('Play Rayman 2 further in the window.', 'Avançar mais em Rayman 2 na janela.'),
      both('A second disc, fixing what it shows in the shared devices.', 'Um segundo disco, corrigindo o que ele mostrar nos dispositivos compartilhados.'),
    ],
    pipeline: [
      {
        title: both('Import', 'Importar'),
        body: both('The launcher reads .gdi and .cue discs, and your boot ROM and flash. Your files are not changed.', 'O launcher lê discos .gdi e .cue, e a sua boot ROM e flash. Os seus arquivos não são alterados.'),
      },
      {
        title: both('Prepare offline', 'Preparar offline'),
        body: both('SH-4 and ARM7 code is found, translated to C++ and compiled. The first preparation takes some minutes.', 'O código SH-4 e ARM7 é encontrado, traduzido para C++ e compilado. A primeira preparação leva alguns minutos.'),
      },
      {
        title: both('Run', 'Rodar'),
        body: both('The session loads only prepared code, with picture, controls and VMU.', 'A sessão carrega só código preparado, com imagem, controles e VMU.'),
      },
      {
        title: both('Stop and include', 'Parar e incluir'),
        body: both('If the session reaches code that was not prepared, it ends with a notice. The next start adds that code first.', 'Se a sessão chega a um código que não foi preparado, ela termina com um aviso. A próxima abertura adiciona esse código antes.'),
      },
    ],
    matrix: [
      {
        area: both('Original system', 'Sistema original'),
        done: both('The boot ROM runs from its first instruction: animation, date screen, main menu and starting a disc', 'A boot ROM roda desde a primeira instrução: animação, tela de data, menu principal e início de um disco'),
        next: both('Two small picture faults: pale shapes behind the logo and a sheared button on the date screen', 'Duas pequenas falhas de imagem: formas claras atrás do logo e um botão torto na tela de data'),
      },
      {
        area: both('Rayman 2 (USA)', 'Rayman 2 (USA)'),
        done: both('Menu, a save on the VMU, the opening and the first level, and the second level loads. Checked with scripted input and no window', 'Menu, um save no VMU, a abertura e a primeira fase, e a segunda fase carrega. Verificado com entrada roteirizada e sem janela'),
        next: both('The rest of the game, and listening to the sound', 'O resto do jogo, e ouvir o som'),
      },
      {
        area: both('Speed', 'Velocidade'),
        done: both('The window holds 50 frames per second in 30-second runs, the console’s rate with the European flash used. Without a window it reaches about 125', 'A janela mantém 50 quadros por segundo em execuções de 30 segundos, a taxa do console com a flash europeia usada. Sem janela, chega a cerca de 125'),
        next: both('Longer sessions', 'Sessões mais longas'),
      },
      {
        area: both('Hardware', 'Hardware'),
        done: both('SH-4, ARM7, PowerVR2 graphics on the processor, AICA sound chip, disc drive, controller and VMU', 'SH-4, ARM7, gráficos do PowerVR2 no processador, chip de som AICA, leitor de disco, controle e VMU'),
        next: both('MMU, modem, dithering and a few graphics and sound transfers', 'MMU, modem, dithering e algumas transferências de gráficos e som'),
      },
      {
        area: both('Launcher', 'Launcher'),
        done: both('Library with covers, firmware page and Play for discs and the system menu, in Portuguese and English', 'Biblioteca com capas, página de firmware e Jogar para discos e para o menu do sistema, em português e inglês'),
        next: both('A published package', 'Um pacote publicado'),
      },
    ],
    highlights: [
      { date: '2027-01-02', text: both('The original boot ROM and a first game run: Rayman 2 completes its first level and loads the second.', 'A boot ROM original e um primeiro jogo rodam: Rayman 2 conclui a primeira fase e carrega a segunda.') },
      { date: '2027-01-02', text: both('New launcher with a library, covers, a firmware page and settings. It does not start games yet.', 'Novo launcher com biblioteca, capas, página de firmware e configurações. Ele ainda não inicia jogos.') },
      { date: '2027-01-02', text: both('Repository created. The first launcher checks .gdi and .cue discs, and CI builds it for Windows, Linux and macOS.', 'Repositório criado. O primeiro launcher verifica discos .gdi e .cue, e a CI o compila para Windows, Linux e macOS.') },
    ],
    platforms: [
      { name: 'Windows x64', state: 'evidence', note: both('Original system and one game', 'Sistema original e um jogo') },
      { name: 'Windows ARM64', state: 'ci' },
      { name: 'Linux x64 / ARM64', state: 'ci' },
      { name: 'macOS 14.4+', state: 'ci', note: both('Intel and Apple silicon', 'Intel e Apple silicon') },
    ],
    shots: [
      {
        id: 'launcher-inspection',
        kind: 'capture',
        title: both('Launcher', 'Launcher'),
        caption: both('Library with test games made for the project, in Portuguese.', 'Biblioteca com jogos de teste criados para o projeto.'),
      },
    ],
    videos: [],
    bannerAlt: both('A Sega Dreamcast and its controller beside the dreamcast-native name, in orange and blue light.', 'Um Sega Dreamcast e seu controle ao lado do nome dreamcast-native, em luz laranja e azul.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Development status', 'Estado do projeto'), path: 'blob/main/STATUS.md' },
      { label: both('Build from source', 'Compilar a partir do código'), path: '#build-from-source' },
    ],
    contributing: null,
    license: both('BSD-3-Clause. The launcher uses Qt under its own license. No games, BIOS files or system software are included.', 'BSD-3-Clause. O launcher usa o Qt, com licença própria. Nenhum jogo, BIOS ou software do sistema é incluído.'),
    credits: both('Format references: Flycast and MAME. Sound chip tables from MAME, and the game window uses SDL 3.', 'Referências do formato: Flycast e MAME. Tabelas do chip de som do MAME, e a janela do jogo usa SDL 3.'),
  },
  {
    slug: 'neogeo-native',
    name: 'neogeo-native',
    console: 'Neo Geo',
    maker: 'SNK',
    year: 1990,
    silicon: '68000 · Z80 · YM2610',
    isa: '68K',
    accent: '#dba642',
    accentSoft: '#5f430c',
    tagline: both('Just started: it checks Neo Geo cartridge files.', 'Recém-iniciado: verifica arquivos de cartucho de Neo Geo.'),
    summary: both(
      'A new project for the Neo Geo AES and MVS. For now, its launcher opens a NeoSD .neo file or a set of .rom chips and shows what is inside. It does not run games yet, and there is no download.',
      'Um projeto novo para o Neo Geo AES e MVS. Por enquanto, o launcher abre um arquivo .neo do NeoSD ou um conjunto de chips .rom e mostra o que há dentro. Ele ainda não roda jogos e não tem download.',
    ),
    reached: both('Reads NeoSD files and split ROM sets; no game runs yet', 'Lê arquivos NeoSD e conjuntos de ROM separados; nenhum jogo roda ainda'),
    tech: both('NeoSD / ROM set reader · Qt launcher · AOT planned', 'Leitor de NeoSD / conjuntos de ROM · launcher Qt · AOT planejado'),
    status: { label: both('Just started · checks files only', 'Recém-iniciado · só verifica arquivos'), tone: 'research' },
    stage: {
      release: null,
      main: { en: 'On 2 Jan, the launcher read NeoSD v1 files and sets of separate chips, checked the numbering and the pairs of C chips, and refused incomplete ones. It only reads: your files are not changed. The tests used files made for the project, not games.', pt: 'Em 02/01, o launcher leu arquivos NeoSD v1 e conjuntos de chips separados, conferiu a numeração e os pares de chips C e recusou os incompletos. Ele só lê: os seus arquivos não são alterados. Os testes usaram arquivos criados para o projeto, não jogos.' },
      research: { en: 'Everything that runs a game: starting the console, both processors, graphics and sound.', pt: 'Tudo o que faz um jogo rodar: início do console, os dois processadores, gráficos e som.' },
    },
    intro: [
      both('neogeo-native is at its first step: reading your files correctly. The plan is the same as in the other projects, with the game’s code translated before launch.', 'O neogeo-native está no primeiro passo: ler os seus arquivos corretamente. O plano é o mesmo dos outros projetos, com o código do jogo traduzido antes de iniciar.'),
      both('AES and MVS BIOS images have separate folders, but nothing starts from them yet. The number of chips does not tell which board revision a set comes from, or whether the dump is good.', 'As BIOS do AES e do MVS têm pastas separadas, mas nada inicia por elas ainda. A quantidade de chips não diz de qual revisão de placa o conjunto veio, nem se a cópia está boa.'),
    ],
    goals: [
      both('A repeatable offline preparation test for the first processor, with a result checked separately.', 'Um teste repetível de preparação offline para o primeiro processador, com resultado conferido à parte.'),
      both('Then graphics, sound and the first game.', 'Depois, gráficos, som e o primeiro jogo.'),
    ],
    pipeline: [
      {
        title: both('Check your file', 'Verificar o arquivo'),
        body: both('Available now. The launcher reads the file and shows what it contains, without changing it.', 'Já disponível. O launcher lê o arquivo e mostra o que há nele, sem alterá-lo.'),
      },
      {
        title: both('Prepare offline', 'Preparar offline'),
        body: both('Next step. The game’s code will be translated and compiled before launch.', 'Próximo passo. O código do jogo será traduzido e compilado antes de iniciar.'),
      },
      {
        title: both('Run', 'Rodar'),
        body: both('Not started. It needs graphics, sound and controls.', 'Ainda não começou. Depende de gráficos, som e controles.'),
      },
    ],
    matrix: [
      {
        area: both('Cartridge check', 'Verificação do cartucho'),
        done: both('NeoSD v1 files, and split sets that share a name prefix: P, M, V, S and paired C chips', 'Arquivos NeoSD v1 e conjuntos separados com o mesmo prefixo no nome: chips P, M, V, S e pares de C'),
        next: both('Identifying the board revision', 'Identificar a revisão da placa'),
      },
      {
        area: both('Launcher', 'Launcher'),
        done: both('Library with covers, firmware page and settings, in Portuguese and English. Play does not start games yet', 'Biblioteca com capas, página de firmware e configurações, em português e inglês. Jogar ainda não inicia jogos'),
        next: both('A published package', 'Um pacote publicado'),
      },
      {
        area: both('Games', 'Jogos'),
        done: both('None yet', 'Nenhum ainda'),
        next: both('Processor, graphics and sound', 'Processador, gráficos e som'),
      },
    ],
    highlights: [
      { date: '2027-01-02', text: both('New launcher with a library, covers, a firmware page and settings. It does not start games yet.', 'Novo launcher com biblioteca, capas, página de firmware e configurações. Ele ainda não inicia jogos.') },
      { date: '2027-01-02', text: both('Repository created. The first launcher checks .neo files and split ROM sets, and CI builds it for Windows, Linux and macOS.', 'Repositório criado. O primeiro launcher verifica arquivos .neo e conjuntos de ROM separados, e a CI o compila para Windows, Linux e macOS.') },
    ],
    platforms: [
      { name: 'Windows x64 / ARM64', state: 'ci', note: both('File check only', 'Só a verificação de arquivos') },
      { name: 'Linux x64 / ARM64', state: 'ci', note: both('File check only', 'Só a verificação de arquivos') },
      { name: 'macOS 14.4+', state: 'ci', note: both('Intel and Apple silicon; file check only', 'Intel e Apple silicon; só a verificação de arquivos') },
    ],
    shots: [
      {
        id: 'launcher-inspection',
        kind: 'capture',
        title: both('Launcher', 'Launcher'),
        caption: both('Library with test games made for the project, in Portuguese.', 'Biblioteca com jogos de teste criados para o projeto.'),
      },
    ],
    videos: [],
    bannerAlt: both('A Neo Geo AES and its arcade stick beside the neogeo-native name, in gold light.', 'Um Neo Geo AES e seu controle arcade ao lado do nome neogeo-native, em luz dourada.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Development status', 'Estado do projeto'), path: 'blob/main/STATUS.md' },
      { label: both('Build from source', 'Compilar a partir do código'), path: '#build-from-source' },
    ],
    contributing: null,
    license: both('BSD-3-Clause. The launcher uses Qt under its own license. No games, BIOS files or system software are included.', 'BSD-3-Clause. O launcher usa o Qt, com licença própria. Nenhum jogo, BIOS ou software do sistema é incluído.'),
    credits: both('Format reference: the Neo Geo loader in MiSTer.', 'Referência do formato: o carregador de Neo Geo do MiSTer.'),
  },
  {
    slug: 'switch-native',
    name: 'switch-native',
    console: 'Switch',
    maker: 'Nintendo',
    year: 2017,
    silicon: 'Tegra X1 · Cortex-A57 · Maxwell',
    isa: 'ARM64',
    accent: '#22c7e6',
    accentSoft: '#0b5263',
    tagline: both('Just started: it organizes and checks Switch files.', 'Recém-iniciado: organiza e verifica arquivos de Switch.'),
    summary: both(
      'A new project for the original Nintendo Switch. For now, its launcher keeps a local library of .nro, .nso, .nsp and .xci files and checks their structure. It does not run games yet, and there is no download.',
      'Um projeto novo para o Nintendo Switch original. Por enquanto, o launcher mantém uma biblioteca local de arquivos .nro, .nso, .nsp e .xci e confere a estrutura deles. Ele ainda não roda jogos e não tem download.',
    ),
    reached: both('Library that recognizes NRO, NSO, NSP and XCI; no game runs yet', 'Biblioteca que reconhece NRO, NSO, NSP e XCI; nenhum jogo roda ainda'),
    tech: both('NRO / NSO / NSP / XCI reader · Qt launcher · AOT planned', 'Leitor NRO / NSO / NSP / XCI · launcher Qt · AOT planejado'),
    status: { label: both('Just started · checks files only', 'Recém-iniciado · só verifica arquivos'), tone: 'research' },
    stage: {
      release: null,
      main: { en: 'On 2 Jan, the installed launcher on Windows x64 read NRO, NSO, NSP and XCI files, refused damaged ones and left the originals unchanged. The tests used files made for the project, not games.', pt: 'Em 02/01, o launcher instalado no Windows x64 leu arquivos NRO, NSO, NSP e XCI, recusou os danificados e manteve os originais intactos. Os testes usaram arquivos criados para o projeto, não jogos.' },
      research: { en: 'Everything that runs a game: offline preparation, system startup, graphics, sound and controls.', pt: 'Tudo o que faz um jogo rodar: preparação offline, início do sistema, gráficos, som e controles.' },
    },
    intro: [
      both('switch-native is at its first step: a library that recognizes your files. The plan is the same as in the other projects, with the code translated before launch.', 'O switch-native está no primeiro passo: uma biblioteca que reconhece os seus arquivos. O plano é o mesmo dos outros projetos, com o código traduzido antes de iniciar.'),
      both('Checking a file needs no firmware or keys. It only reads the outer structure: nothing is decrypted, and it does not confirm that a package holds a game.', 'Verificar um arquivo não precisa de firmware nem de chaves. A leitura alcança só a estrutura externa: nada é descriptografado, e ela não confirma que um pacote contém um jogo.'),
    ],
    goals: [
      both('Check a small ARM64 homebrew program of the project’s own, before offline preparation is turned on.', 'Verificar um pequeno programa homebrew ARM64 do próprio projeto, antes de ligar a preparação offline.'),
      both('Then system startup, graphics and the first sessions.', 'Depois, a inicialização do sistema, os gráficos e as primeiras sessões.'),
    ],
    pipeline: [
      {
        title: both('Check your file', 'Verificar o arquivo'),
        body: both('Available now. The launcher reads the file and shows what it contains, without changing it.', 'Já disponível. O launcher lê o arquivo e mostra o que há nele, sem alterá-lo.'),
      },
      {
        title: both('Prepare offline', 'Preparar offline'),
        body: both('Next step. The game’s code will be translated and compiled before launch.', 'Próximo passo. O código do jogo será traduzido e compilado antes de iniciar.'),
      },
      {
        title: both('Run', 'Rodar'),
        body: both('Not started. It needs graphics, sound and controls.', 'Ainda não começou. Depende de gráficos, som e controles.'),
      },
    ],
    matrix: [
      {
        area: both('File check', 'Verificação de arquivos'),
        done: both('NRO programs, NSO modules, and the file tables of NSP packages and XCI images. Cut or damaged files are refused', 'Programas NRO, módulos NSO e as tabelas de arquivos de pacotes NSP e imagens XCI. Arquivos cortados ou danificados são recusados'),
        next: both('Module identity and load ranges', 'Identidade dos módulos e faixas de carregamento'),
      },
      {
        area: both('Launcher', 'Launcher'),
        done: both('Library with your own cover images, firmware page and settings, in Portuguese and English. Play is turned off for now', 'Biblioteca com as suas próprias imagens de capa, página de firmware e configurações, em português e inglês. Jogar está desativado por enquanto'),
        next: both('A published package', 'Um pacote publicado'),
      },
      {
        area: both('Games', 'Jogos'),
        done: both('None yet', 'Nenhum ainda'),
        next: both('Processor, graphics and sound', 'Processador, gráficos e som'),
      },
    ],
    highlights: [
      { date: '2027-01-02', text: both('Repository created. The first launcher has a library that checks .nro, .nso, .nsp and .xci files, and CI builds it for Windows, Linux and macOS.', 'Repositório criado. O primeiro launcher tem uma biblioteca que verifica arquivos .nro, .nso, .nsp e .xci, e a CI o compila para Windows, Linux e macOS.') },
    ],
    platforms: [
      { name: 'Windows x64 / ARM64', state: 'ci', note: both('File check only', 'Só a verificação de arquivos') },
      { name: 'Linux x64 / ARM64', state: 'ci', note: both('File check only', 'Só a verificação de arquivos') },
      { name: 'macOS 14.4+', state: 'ci', note: both('Intel and Apple silicon; file check only', 'Intel e Apple silicon; só a verificação de arquivos') },
    ],
    shots: [
      {
        id: 'launcher-inspection',
        kind: 'capture',
        title: both('Launcher', 'Launcher'),
        caption: both('Home page with test files made for the project, in Portuguese.', 'Página inicial com arquivos de teste criados para o projeto.'),
      },
    ],
    videos: [],
    bannerAlt: both('A Nintendo Switch with blue and red controllers beside the switch-native name, in red light.', 'Um Nintendo Switch com controles azul e vermelho ao lado do nome switch-native, em luz vermelha.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Development status', 'Estado do projeto'), path: 'blob/main/STATUS.md' },
      { label: both('Build from source', 'Compilar a partir do código'), path: '#build-from-source' },
    ],
    contributing: null,
    license: both('BSD-3-Clause. The launcher uses Qt under its own license. No games, firmware or keys are included.', 'BSD-3-Clause. O launcher usa o Qt, com licença própria. Nenhum jogo, firmware ou chave é incluído.'),
    credits: both('Format references: libnx, switch-tools and hactool.', 'Referências do formato: libnx, switch-tools e hactool.'),
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

type MediaEntry = {
  banner: { width: number; height: number; source: string } | null;
  shots: Record<string, { width: number; height: number; source: string }>;
};
export const mediaFor = (slug: Slug) => (media as Record<string, MediaEntry>)[slug];

export const repoUrl = (slug: Slug) => `https://github.com/fabegalo/${slug}`;
export const repoLink = (slug: Slug, path: string) =>
  path.startsWith('#') ? `${repoUrl(slug)}${path}` : `${repoUrl(slug)}/${path}`;

/** "Sony PlayStation 2", but "Nintendo 64" rather than "Nintendo Nintendo 64". */
export const fullConsole = (p: Pick<Project, 'maker' | 'console'>) =>
  p.console.split(' ').includes(p.maker) ? p.console : `${p.maker} ${p.console}`;
