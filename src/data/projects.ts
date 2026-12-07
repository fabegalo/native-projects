/**
 * Project content.
 *
 * Every statement below is taken from the projects' own README, STATUS and
 * docs on `main` (reviewed 7 Dec 2026). Do not add compatibility, gameplay,
 * FPS or platform claims that those documents do not make. Live numbers
 * (stars, releases, dates) come from the build-time GitHub snapshot instead.
 */
import media from './media.json';

export type L = { en: string; pt: string };
export type Slug = 'x360-native' | 'ps2-native' | 'xone-native' | 'ps3-native' | 'megadrive-native' | 'snes-native' | 'psp-native' | 'psvita-native';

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
  maker: 'Microsoft' | 'Sony' | 'Sega' | 'Nintendo';
  year: number;
  silicon: string;
  /** Short code shown on the hero die (architecture family). */
  isa: string;
  accent: string;
  accentSoft: string;
  tagline: L;
  summary: L;
  tech: L;
  status: { label: L; tone: 'release' | 'research' };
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
      'Static PowerPC recompilation, the original Dashboard 17559 and a compatibility runtime built on ReXGlue.',
      'Recompilação estática de PowerPC, a Dashboard 17559 original e um runtime de compatibilidade baseado no ReXGlue.',
    ),
    summary: both(
      'Analyzes the original PowerPC code before launch, generates C++ and compiles it into a native PC executable. A ReXGlue-based runtime recreates console services and translates Xenos graphics to the host GPU.',
      'Analisa o código PowerPC original antes da execução, gera C++ e o compila em um executável nativo para PC. Um runtime baseado no ReXGlue recria os serviços do console e traduz os gráficos Xenos para a GPU do host.',
    ),
    tech: both('PowerPC AOT → C++ · ReXGlue · Xenos → D3D12', 'AOT PowerPC → C++ · ReXGlue · Xenos → D3D12'),
    status: { label: both('Experimental · public releases', 'Experimental · releases públicas'), tone: 'release' },
    intro: [
      both(
        'x360-native is an open research platform for running Xbox 360 software through static PowerPC recompilation. No JIT or instruction interpreter runs in the main path; a compatibility runtime built on ReXGlue v0.13.1 still recreates console services and translates Xenos graphics work to the host GPU.',
        'O x360-native é uma plataforma aberta de pesquisa para executar software de Xbox 360 por meio de recompilação estática de PowerPC. Nenhum JIT ou interpretador de instruções roda no caminho principal; um runtime de compatibilidade baseado no ReXGlue v0.13.1 ainda recria os serviços do console e traduz o trabalho gráfico do Xenos para a GPU do host.',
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
        area: both('Castle Crashers', 'Castle Crashers'),
        done: both('Launch from 17559, menu, input, rendering, return to the dashboard', 'Inicia pela 17559, menu, entrada, renderização, retorno à dashboard'),
        next: both('Campaign, entitlement, save/load', 'Campanha, entitlement, save/load'),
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
        area: both('Motocross Madness', 'Motocross Madness'),
        done: both('Tutorial movement and objectives', 'Movimentação e objetivos do tutorial'),
        next: both('Full My Games/profile/Guide flow, races, save/load', 'Fluxo completo de My Games/perfil/Guide, corridas, save/load'),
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
        done: both('Experimental execution and synthetic GPU contracts', 'Execução experimental e contratos sintéticos de GPU'),
        next: both('Gameplay performance; Xenos results do not transfer', 'Desempenho em gameplay; resultados do Xenos não se transferem'),
      },
    ],
    highlights: [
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
      { name: 'macOS Apple Silicon', state: 'package' },
      { name: 'macOS Intel', state: 'package' },
    ],
    shots: [
      {
        id: 'dashboard-home',
        kind: 'capture',
        title: both('Original Dashboard 17559 · Home', 'Dashboard 17559 original · Home'),
        caption: both('Xenos D3D12 backend, local test session, October 2026.', 'Backend Xenos D3D12, sessão de teste local, outubro de 2026.'),
      },
      {
        id: 'dashboard-games',
        kind: 'capture',
        title: both('Dashboard 17559 · Games tab', 'Dashboard 17559 · aba Games'),
        caption: both('My Games tile, captured with the experimental Native D3D12 backend.', 'Bloco My Games, capturado com o backend experimental Native D3D12.'),
      },
      {
        id: 'castle-crashers-menu',
        kind: 'capture',
        title: both('Castle Crashers · main menu', 'Castle Crashers · menu principal'),
        caption: both('Launched from Dashboard 17559. A reached state, not certified gameplay.', 'Iniciado pela Dashboard 17559. Um estado alcançado, não gameplay certificado.'),
      },
      {
        id: 'forza-horizon-driving',
        kind: 'capture',
        title: both('Forza Horizon · open road with HUD', 'Forza Horizon · estrada com HUD'),
        caption: both('Driving with input and audio. Campaign and save/load are not certified.', 'Direção com entrada e áudio. Campanha e save/load não são certificados.'),
      },
      {
        id: 'forza-horizon-2-title',
        kind: 'capture',
        title: both('Forza Horizon 2 · title screen', 'Forza Horizon 2 · tela de título'),
        caption: both('Generic AOT path.', 'Caminho de AOT genérico.'),
      },
      {
        id: 'minecraft-tutorial-world',
        kind: 'capture',
        title: both('Minecraft · tutorial world', 'Minecraft · mundo tutorial'),
        caption: both('Generic AOT path, trial tutorial.', 'Caminho de AOT genérico, tutorial da versão trial.'),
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
    bannerAlt: both('Official x360-native banner: an abstract console dissolving into native processor circuitry.', 'Banner oficial do x360-native: um console abstrato se dissolvendo em circuitos de processador nativo.'),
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
      'Ahead-of-time recompilation of PlayStation 2 code with a shared native runtime — God of War, Shadow of the Colossus and Super Bust-A-Move already run from the user’s own discs.',
      'Recompilação antecipada de código de PlayStation 2 com um runtime nativo compartilhado — God of War, Shadow of the Colossus e Super Bust-A-Move já rodam a partir dos discos do próprio usuário.',
    ),
    summary: both(
      'Translates Emotion Engine code to C++20 ahead of time with a pinned, patched PS2Recomp and links it with a shared runtime: kernel/IOP HLE, paraLLEl-GS on Vulkan, VU1 on the PCSX2 microVU, SPU2 and IPU. Three commercial games run with picture, sound and controller input; compatibility is still narrow.',
      'Traduz antecipadamente o código do Emotion Engine para C++20 com um PS2Recomp fixado e com patches, e o liga a um runtime compartilhado: HLE de kernel/IOP, paraLLEl-GS no Vulkan, VU1 no microVU do PCSX2, SPU2 e IPU. Três jogos comerciais rodam com imagem, som e controle; a compatibilidade ainda é restrita.',
    ),
    tech: both('EE AOT · PS2Recomp · paraLLEl-GS (Vulkan) · microVU', 'AOT do EE · PS2Recomp · paraLLEl-GS (Vulkan) · microVU'),
    status: { label: both('Experimental · games running · no release', 'Experimental · jogos rodando · sem release'), tone: 'research' },
    intro: [
      both(
        'The goal is to run the original PlayStation 2 games and BIOS/Browser on modern computers, following the x360-native model: the game’s code is translated statically (AOT) into native code, and the rest of the console is provided by a shared runtime with native HLE services. Each game goes through one generic pipeline — Import → Prepare → Play — not a per-game port: when a new title fails, the fix goes into the shared component.',
        'O objetivo é rodar os jogos e a BIOS/Browser originais do PlayStation 2 em computadores modernos, seguindo o modelo do x360-native: o código do jogo é traduzido estaticamente (AOT) para código nativo, e o resto do console é fornecido por um runtime compartilhado com serviços HLE nativos. Cada jogo passa por um único pipeline genérico — Importar → Preparar → Jogar — e não por um porte específico: quando um novo título falha, a correção vai para o componente compartilhado.',
      ),
      both(
        'It is experimental, but already running commercial games: God of War, Shadow of the Colossus and Super Bust-A-Move boot from the user’s own disc, are recompiled ahead of time and run natively with picture, sound and controller input. Compatibility is still narrow, speed varies by scene and nothing is a release yet.',
        'É experimental, mas já roda jogos comerciais: God of War, Shadow of the Colossus e Super Bust-A-Move iniciam a partir do disco do próprio usuário, são recompilados antecipadamente e rodam nativamente com imagem, som e controle. A compatibilidade ainda é restrita, a velocidade varia por cena e ainda não há release.',
      ),
    ],
    goals: [
      both('Original BIOS/Browser and games, with faithful GS, DMA, SPU2, controls and timing.', 'BIOS/Browser e jogos originais, com GS, DMA, SPU2, controles e temporização fiéis.'),
      both('Wider game coverage through fixes in shared components — no per-game hacks or silent fallbacks.', 'Mais jogos compatíveis por meio de correções nos componentes compartilhados — sem hacks por jogo ou fallbacks silenciosos.'),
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
        done: both('VU0 macro mode translated with the EE; VU1 on the PCSX2 microVU (x86-64), on its own thread by default', 'Modo macro da VU0 traduzido junto com o EE; VU1 no microVU do PCSX2 (x86-64), em thread própria por padrão'),
        next: both('Native VU1 path for ARM64', 'Caminho nativo de VU1 para ARM64'),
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
        done: both('Original OSDSYS prepared and started in the same runtime; persistent virtual NVM for supported profiles', 'OSDSYS original preparado e iniciado no mesmo runtime; NVM virtual persistente para perfis suportados'),
        next: both('Validate more firmware revisions and the system → game → system cycle', 'Validar mais revisões de firmware e o ciclo sistema → jogo → sistema'),
      },
    ],
    highlights: [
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
      { name: 'Windows ARM64', state: 'ci' },
      { name: 'Linux x64 / Steam Deck', state: 'ci' },
      { name: 'Linux ARM64', state: 'ci' },
      { name: 'macOS Apple Silicon', state: 'ci' },
      { name: 'macOS Intel', state: 'ci' },
    ],
    shots: [
      {
        id: 'god-of-war-title',
        kind: 'capture',
        title: both('God of War · title screen', 'God of War · tela de título'),
        caption: both('Native executable built by ps2n from the user’s own disc (SCUS-97399), Windows x64, Fidelity mode.', 'Executável nativo gerado pelo ps2n a partir do disco do próprio usuário (SCUS-97399), Windows x64, modo Fidelity.'),
      },
      {
        id: 'god-of-war-intro',
        kind: 'capture',
        title: both('God of War · opening cinematic', 'God of War · cinemática de abertura'),
        caption: both('Rendered by paraLLEl-GS with VU1 on the PCSX2 microVU.', 'Renderizada pelo paraLLEl-GS com a VU1 no microVU do PCSX2.'),
      },
      {
        id: 'shadow-of-the-colossus',
        kind: 'capture',
        title: both('Shadow of the Colossus · gameplay', 'Shadow of the Colossus · gameplay'),
        caption: both('SCUS-97472 reaching gameplay, including the overlay modules the game links itself. Not a certification of the whole game.', 'SCUS-97472 chegando ao gameplay, incluindo os módulos overlay que o próprio jogo liga. Não é certificação do jogo inteiro.'),
      },
      {
        id: 'super-bust-a-move',
        kind: 'capture',
        title: both('Super Bust-A-Move · match', 'Super Bust-A-Move · partida'),
        caption: both('SLUS-20115: title, menus and matches at full speed.', 'SLUS-20115: título, menus e partidas em velocidade total.'),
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
      'Original ps2-native code is BSD-3-Clause. The directly compiled PS2Recomp HLE kernel, and the PCSX2 SPU2 and microVU components compiled into the games, are GPL-3.0, so combined binaries must comply with GPL-3.0, including corresponding source.',
      'O código original do ps2-native é BSD-3-Clause. O kernel HLE do PS2Recomp, compilado diretamente, e os componentes SPU2 e microVU do PCSX2 compilados nos jogos são GPL-3.0; por isso binários combinados precisam cumprir a GPL-3.0, incluindo o código-fonte correspondente.',
    ),
    credits: both(
      'Built on PS2Recomp by ran-j, paraLLEl-GS by Arntzen Software, and the SPU2 and microVU components of PCSX2. Missing covers come from xlenore/ps2-covers and are never bundled.',
      'Construído sobre o PS2Recomp, de ran-j, o paraLLEl-GS, da Arntzen Software, e os componentes SPU2 e microVU do PCSX2. Capas ausentes vêm do xlenore/ps2-covers e nunca são incluídas no projeto.',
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
      'x86-64 execution research for Xbox One: an ERA runtime for original titles, with the authentic SystemOS dashboard as the long-term goal.',
      'Pesquisa de execução x86-64 para Xbox One: um runtime ERA para títulos originais, com a dashboard autêntica do SystemOS como objetivo de longo prazo.',
    ),
    summary: both(
      'Runs original ERA titles through partial KernelX / Xbox WinRT services and D3D11.X → D3D12 translation. A locally recreated dashboard drives the same runtime while the original SystemOS remains a future goal.',
      'Executa títulos ERA originais com serviços parciais de KernelX / Xbox WinRT e tradução D3D11.X → D3D12. Uma dashboard recriada localmente aciona o mesmo runtime, enquanto o SystemOS original continua sendo um objetivo futuro.',
    ),
    tech: both('x86-64 ERA runtime · KernelX / WinRT · D3D11.X → D3D12', 'Runtime ERA x86-64 · KernelX / WinRT · D3D11.X → D3D12'),
    status: { label: both('Runtime research · no public release', 'Pesquisa de runtime · sem release pública'), tone: 'research' },
    intro: [
      both(
        'Xbox One software targets x86-64, but its original environment consists of separate HostOS, SystemOS and GameOS/ERA components, with Xbox-specific virtualization, services, devices, graphics interfaces and security. Matching the CPU architecture alone does not make its executables ordinary desktop programs.',
        'O software do Xbox One tem como alvo x86-64, mas seu ambiente original é formado por componentes separados — HostOS, SystemOS e GameOS/ERA — com virtualização, serviços, dispositivos, interfaces gráficas e segurança próprios do Xbox. Ter a mesma arquitetura de CPU não transforma seus executáveis em programas de desktop comuns.',
      ),
      both(
        'The preferred strategy is direct x86-64 execution where technically demonstrated, with a modular compatibility layer for Xbox services, and a VM-based or hybrid SystemOS path only when real dependencies require it. This is not a port of x360-native’s PowerPC AOT architecture.',
        'A estratégia preferida é a execução direta de x86-64 onde isso estiver tecnicamente demonstrado, com uma camada modular de compatibilidade para os serviços do Xbox, e um caminho de SystemOS via VM ou híbrido somente quando dependências reais exigirem. Isto não é um porte da arquitetura AOT de PowerPC do x360-native.',
      ),
    ],
    goals: [
      both('Launch the original SystemOS shell and dashboard and navigate it with a controller.', 'Inicializar o shell e a dashboard originais do SystemOS e navegá-los com um controle.'),
      both('Local profiles, Guide and library inside the original shell.', 'Perfis locais, Guide e biblioteca dentro do shell original.'),
      both('Launch a supported game from that dashboard and return to the original shell.', 'Iniciar um jogo suportado a partir dessa dashboard e retornar ao shell original.'),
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
        body: both('An ERA x86-64 loader with partial KernelX and Xbox WinRT contracts runs the original title code.', 'Um loader ERA x86-64 com contratos parciais de KernelX e Xbox WinRT executa o código original do título.'),
      },
      {
        title: both('Graphics translation', 'Tradução gráfica'),
        body: both('The Windows ERA backend translates a subset of D3D11.X to D3D12. Complete renderer coverage is unfinished.', 'O backend ERA para Windows traduz um subconjunto de D3D11.X para D3D12. A cobertura completa do renderizador ainda não está concluída.'),
      },
      {
        title: both('Session supervisor', 'Supervisor de sessão'),
        body: both('Dashboard → title → Guide → return, sharing console state, catalog and storage. The original SystemOS will plug into the same contracts.', 'Dashboard → título → Guide → retorno, compartilhando estado do console, catálogo e armazenamento. O SystemOS original vai se conectar aos mesmos contratos.'),
      },
    ],
    matrix: [
      {
        area: both('GameOS / ERA / graphics', 'GameOS / ERA / gráficos'),
        done: both('Original x86-64 title execution, partial KernelX/Xbox WinRT services and D3D11.X → D3D12 translation; Sonic Mania and Forza Horizon 2 title screens; supervised return to the local dashboard', 'Execução de títulos x86-64 originais, serviços parciais de KernelX/Xbox WinRT e tradução D3D11.X → D3D12; telas de título do Sonic Mania e do Forza Horizon 2; retorno supervisionado à dashboard local'),
        next: both('Certified commercial gameplay, audible original audio, complete API/graphics coverage', 'Gameplay comercial certificado, áudio original audível, cobertura completa de API/gráficos'),
      },
      {
        area: both('Local dashboard (recreation)', 'Dashboard local (recriação)'),
        done: both('NXOE 2015-style Home, Guide and library layout; local profiles, My games & apps, settings, keyboard and XInput navigation, UI sounds; folder import by manifest + SHA-256; launch and return with the real exit result', 'Home, Guide e biblioteca no estilo da NXOE de 2015; perfis locais, Meus jogos e apps, configurações, navegação por teclado e XInput, sons de interface; importação de pasta por manifesto + SHA-256; iniciar e retornar com o resultado real de saída'),
        next: both('Commercial gameplay through it; Linux/macOS host adapters; physical-controller validation', 'Gameplay comercial por ela; adaptadores de host para Linux/macOS; validação com controle físico'),
      },
      {
        area: both('SystemOS / original dashboard', 'SystemOS / dashboard original'),
        done: both('Architecture and obstacles documented', 'Arquitetura e obstáculos documentados'),
        next: both('Original frame, boot, navigation, Guide, profiles', 'Frame original, boot, navegação, Guide, perfis'),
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
      {
        date: '2026-12-05',
        text: both('Optional graphics capture and replay on the ERA stream: a real Forza Horizon 2 segment of 23 commands and 82 objects replayed six times with exact native pixels and memory. A diagnostic, not a global FPS figure.', 'Captura e replay gráficos opcionais no stream ERA: um trecho real de Forza Horizon 2 com 23 comandos e 82 objetos foi reproduzido seis vezes com pixels nativos e memória exatos. É um diagnóstico, não um número global de FPS.'),
      },
      {
        date: '2026-12-05',
        text: both('SystemOS preparation: a dependency graph of eleven original components was mapped and audited. The profile is still blocked — no original SystemOS code has run.', 'Preparação do SystemOS: um grafo de dependências de onze componentes originais foi mapeado e auditado. O perfil continua bloqueado — nenhum código original do SystemOS foi executado.'),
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
      { name: 'Windows x64', state: 'evidence', note: both('Local dashboard and ERA runtime, local sessions', 'Dashboard local e runtime ERA, sessões locais') },
      { name: 'Windows / Linux / macOS host builds', state: 'ci', note: both('CI builds and tests; not runtime support', 'Build e testes em CI; não é suporte de runtime') },
      { name: 'Windows ARM64', state: 'planned' },
      { name: 'Linux x64 / Steam Deck', state: 'planned' },
      { name: 'Linux ARM64', state: 'planned' },
      { name: 'macOS Intel / Apple Silicon', state: 'planned' },
    ],
    shots: [
      {
        id: 'sonic-mania-title',
        kind: 'capture',
        title: both('Sonic Mania · original title screen', 'Sonic Mania · tela de título original'),
        caption: both('Rendered by the ERA runtime, Windows x64, 15 Nov 2026. Gameplay not certified.', 'Renderizada pelo runtime ERA, Windows x64, 15/11/2026. Gameplay não certificado.'),
      },
      {
        id: 'forza-horizon-2-title',
        kind: 'capture',
        title: both('Forza Horizon 2 · original title screen', 'Forza Horizon 2 · tela de título original'),
        caption: both('Shown in the xone-era window on Windows x64, with the game set to Brazilian Portuguese. Gameplay not certified.', 'Exibida na janela do xone-era no Windows x64, com o jogo em português do Brasil. Gameplay não certificado.'),
      },
      {
        id: 'local-dashboard-home',
        kind: 'local-recreation',
        title: both('Local dashboard · Home after title return', 'Dashboard local · Home após o retorno do título'),
        caption: both('Output of the locally recreated dashboard (local_recreation), inspired by the 2015 NXOE. This is not the original SystemOS.', 'Saída da dashboard recriada localmente (local_recreation), inspirada na NXOE de 2015. Não é o SystemOS original.'),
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
      'PPU and SPU ahead-of-time recompilation on ps3recomp, with RSX on D3D12 — Angry Birds Trilogy has already cleared its first level natively.',
      'Recompilação antecipada de PPU e SPU sobre o ps3recomp, com RSX em D3D12 — Angry Birds Trilogy já completou sua primeira fase nativamente.',
    ),
    summary: both(
      'Translates original PPU/SPU code ahead of time and runs the compiled native modules with ps3recomp’s compatibility runtime, LV2/HLE services and RSX graphics, with no JIT or interpreter fallback. Gameplay has been demonstrated locally in Angry Birds Trilogy; other titles and the original VSH/XMB are still in development.',
      'Traduz antecipadamente o código PPU/SPU original e executa os módulos nativos compilados com o runtime de compatibilidade, os serviços LV2/HLE e os gráficos RSX do ps3recomp, sem JIT nem fallback para interpretador. O gameplay foi demonstrado localmente em Angry Birds Trilogy; outros títulos e o VSH/XMB original seguem em desenvolvimento.',
    ),
    tech: both('PPU/SPU AOT · ps3recomp · RSX → D3D12', 'AOT PPU/SPU · ps3recomp · RSX → D3D12'),
    status: { label: both('Experimental · gameplay demonstrated · no release', 'Experimental · gameplay demonstrado · sem release'), tone: 'research' },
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
      both('Complete original VSH/XMB boot, navigation and system/game return.', 'Boot completo do VSH/XMB original, navegação e retorno sistema/jogo.'),
      both('Broader compatibility — full campaigns and more titles — through shared fixes with reusable regressions.', 'Compatibilidade mais ampla — campanhas completas e mais títulos — com correções compartilhadas e regressões reutilizáveis.'),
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
        done: both('Title/menu, Classic 1-1 completed with 29,850 points, save writes, offline trophy progress and Classic 1-2 loaded', 'Título/menu, Classic 1-1 concluída com 29.850 pontos, gravação de save, progresso offline de troféus e Classic 1-2 carregada'),
        next: both('Full campaign, broad compatibility and audio fidelity validation', 'Campanha completa, compatibilidade ampla e validação de fidelidade de áudio'),
      },
      {
        area: both('God of War', 'God of War'),
        done: both('God of War I: original menus, difficulty selection and new-game loading in an isolated native-MSAA experiment', 'God of War I: menus originais, escolha de dificuldade e carregamento de novo jogo em um experimento isolado com MSAA nativo'),
        next: both('MPEG-2 SPU AOT preparation, gameplay and RSX sample calibration', 'Preparação AOT de SPU para MPEG-2, gameplay e calibração de amostras do RSX'),
      },
      {
        area: both('God of War: Ascension', 'God of War: Ascension'),
        done: both('Original boot, WWS SPU jobs, initial colour import and GPU downloads; presentation remains black', 'Boot original, jobs de SPU WWS, importação inicial de cor e downloads da GPU; a apresentação continua preta'),
        next: both('Visible rendering, NV47 compression validation and gameplay', 'Renderização visível, validação da compressão NV47 e gameplay'),
      },
      {
        area: both('El Chavo', 'El Chavo'),
        done: both('Original intro, six SPU workers, streamed AOT jobs and original registry creation in virtual flash', 'Intro original, seis workers de SPU, jobs AOT em streaming e criação do registro original em flash virtual'),
        next: both('Save indicator, menu and gameplay', 'Indicador de save, menu e gameplay'),
      },
      {
        area: both('Original VSH/XMB', 'VSH/XMB original'),
        done: both('Partial original firmware execution through AOT', 'Execução parcial do firmware original via AOT'),
        next: both('Complete boot, navigation and system/game return', 'Boot completo, navegação e retorno sistema/jogo'),
      },
      {
        area: both('Runtime and platforms', 'Runtime e plataformas'),
        done: both('Windows x64, real D3D12 GPU execution and local Release regressions', 'Windows x64, execução real em GPU D3D12 e regressões Release locais'),
        next: both('Runtime evidence on Linux, macOS, ARM64 and Steam Deck', 'Evidência de runtime no Linux, macOS, ARM64 e Steam Deck'),
      },
    ],
    highlights: [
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
      { name: 'Windows x64', state: 'evidence', note: both('Gameplay demonstrated locally on real D3D12 GPU execution', 'Gameplay demonstrado localmente com execução real em GPU D3D12') },
      { name: 'Windows / Linux / macOS', state: 'ci', note: both('CI builds; a passing build is not gameplay evidence', 'Builds em CI; build aprovado não é evidência de gameplay') },
      { name: 'Linux / macOS runtime', state: 'planned' },
      { name: 'ARM64 / Steam Deck', state: 'planned' },
    ],
    shots: [
      {
        id: 'angry-birds-clear',
        kind: 'capture',
        title: both('Angry Birds Trilogy · Classic 1-1 cleared', 'Angry Birds Trilogy · Classic 1-1 concluída'),
        caption: both('Real local GPU capture: Windows x64, RTX 4070, RSX/D3D12, virtual controller, 29,850 points. The full campaign is not certified.', 'Captura real de GPU local: Windows x64, RTX 4070, RSX/D3D12, controle virtual, 29.850 pontos. A campanha completa não é certificada.'),
      },
    ],
    videos: [],
    bannerAlt: both('Official ps3-native banner: concept art depicting CELL, SPUs, RSX and native PC execution; not a gameplay screenshot.', 'Banner oficial do ps3-native: arte conceitual com CELL, SPUs, RSX e execução nativa no PC; não é uma captura de gameplay.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Current status', 'Status atual'), path: '#current-status' },
      { label: both('Build and check', 'Build e verificação'), path: '#build-and-check' },
      { label: both('Command contracts', 'Contratos de comandos'), path: '#command-contracts' },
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
    silicon: 'Motorola 68000 · Zilog Z80 · VDP · YM2612 / PSG',
    isa: 'M68K',
    accent: '#ff6b5e',
    accentSoft: '#7a2620',
    tagline: both(
      '16-bit code, native future: offline 68000 and Z80 recompilation with one integrated hardware runtime for the Mega Drive / Genesis family.',
      'Código de 16 bits, futuro nativo: recompilação offline de 68000 e Z80 com um único runtime de hardware integrado para a família Mega Drive / Genesis.',
    ),
    summary: both(
      'Translates original cartridge code for the 68000 and Z80 ahead of time and runs it in a C++20 native machine with one shared hardware state, using pinned ISC-licensed ares devices for VDP, FM/PSG, buses, controllers and timing. Golden Axe has been observed running on Windows x64.',
      'Traduz antecipadamente o código original dos cartuchos para 68000 e Z80 e o executa em uma máquina nativa em C++20 com um único estado de hardware, usando dispositivos do ares (licença ISC) em versão fixada para VDP, FM/PSG, barramentos, controles e temporização. Golden Axe já foi observado rodando no Windows x64.',
    ),
    tech: both('68000/Z80 AOT · ares hardware · software VDP', 'AOT 68000/Z80 · hardware do ares · VDP em software'),
    status: { label: both('Experimental · first game running · no release', 'Experimental · primeiro jogo rodando · sem release'), tone: 'research' },
    intro: [
      both(
        'megadrive-native is static ahead-of-time recompilation plus an integrated hardware runtime for the classic Sega Mega Drive / Genesis family. A C++20/CMake native machine runs offline-translated original cartridge code with one shared hardware state. The management CLI imports and prepares content; it does not imitate a console dashboard.',
        'O megadrive-native é recompilação estática antecipada mais um runtime de hardware integrado para a família clássica Sega Mega Drive / Genesis. Uma máquina nativa em C++20/CMake executa o código original dos cartuchos traduzido offline, com um único estado de hardware compartilhado. A CLI de gerenciamento importa e prepara o conteúdo; ela não imita uma dashboard de console.',
      ),
      both(
        'The 68000 and Z80 run prepared native operations — a missing translation stops explicitly, with no interpreter or JIT fallback. It is experimental research, not general game compatibility: Golden Axe boots and renders its original game, while Mega-CD and 32X are planned, not implemented.',
        'O 68000 e o Z80 executam operações nativas preparadas — uma tradução ausente para explicitamente, sem fallback para interpretador ou JIT. É pesquisa experimental, não compatibilidade geral de jogos: Golden Axe inicia e renderiza seu jogo original, enquanto Mega-CD e 32X estão planejados, não implementados.',
      ),
    ],
    goals: [
      both('More commercial titles, a full campaign and physical-hardware pixel, audio and timing comparisons.', 'Mais títulos comerciais, uma campanha completa e comparações de pixel, áudio e temporização com o hardware real.'),
      both('SRAM/EEPROM persistence, native banked-code preparation and more board and region profiles.', 'Persistência de SRAM/EEPROM, preparação nativa de código em bancos e mais perfis de placa e região.'),
      both('SVP, Mega-CD, 32X and CD+32X sharing the same devices and clocks, with the original Mega-CD BIOS running original code.', 'SVP, Mega-CD, 32X e CD+32X compartilhando os mesmos dispositivos e clocks, com a BIOS original do Mega-CD executando código original.'),
      both('A Native/Enhanced graphics path next to the original software VDP.', 'Um caminho gráfico Native/Enhanced ao lado do VDP original em software.'),
      both('Linux x64 and macOS Apple Silicon interactive adapters.', 'Adaptadores interativos para Linux x64 e macOS Apple Silicon.'),
    ],
    pipeline: [
      {
        title: both('Import your cartridge', 'Importe seu cartucho'),
        body: both('Raw .md, .gen or .bin dumps with a SEGA header are validated and identified by SHA-256. Originals stay read-only.', 'Dumps brutos .md, .gen ou .bin com cabeçalho SEGA são validados e identificados por SHA-256. Os originais continuam somente leitura.'),
      },
      {
        title: both('Prepare every address offline', 'Preparação offline de cada endereço'),
        body: both('The 68000 compiler prepares every aligned ROM address, sharing identical native operations; Z80 code is prepared by its own generator. No per-title seeds.', 'O compilador de 68000 prepara cada endereço alinhado da ROM, compartilhando operações nativas idênticas; o código Z80 é preparado pelo seu próprio gerador. Sem sementes por título.'),
      },
      {
        title: both('One integrated machine', 'Uma máquina integrada'),
        body: both('Native code runs with ares VDP, FM/PSG, buses, controllers and timing in one session, with prefetch, wait states, IRQs and DMA routed through the same hardware.', 'O código nativo roda com VDP, FM/PSG, barramentos, controles e temporização do ares em uma única sessão, com prefetch, wait states, IRQs e DMA passando pelo mesmo hardware.'),
      },
      {
        title: both('Explicit misses', 'Ausências explícitas'),
        body: both('Code loaded into RAM that was not prepared stops the machine and is saved locally for a later offline preparation. The running session never invokes a compiler.', 'Código carregado na RAM que não foi preparado para a máquina e é salvo localmente para uma preparação offline posterior. A sessão em execução nunca chama um compilador.'),
      },
    ],
    matrix: [
      {
        area: both('Golden Axe (World) (Rev A)', 'Golden Axe (World) (Rev A)'),
        done: both('Original title/menu and first-stage graphics in the native window; keyboard controls and sound confirmed by the maintainer; 7,200-frame interactive session with normal exit', 'Título/menu original e gráficos da primeira fase na janela nativa; controles pelo teclado e som confirmados pelo mantenedor; sessão interativa de 7.200 frames com saída normal'),
        next: both('Full campaign, physical XInput pads, hardware conformance', 'Campanha completa, controles XInput físicos, conformidade com o hardware'),
      },
      {
        area: both('68000 / Z80', '68000 / Z80'),
        done: both('Offline native operations for every aligned ROM address; RAM code variants prepared after explicit stops', 'Operações nativas offline para cada endereço alinhado da ROM; variantes de código na RAM preparadas após paradas explícitas'),
        next: both('Native banked-code preparation; combining native basic blocks', 'Preparação nativa de código em bancos; combinação de blocos básicos nativos'),
      },
      {
        area: both('Video, audio and input', 'Vídeo, áudio e entrada'),
        done: both('Software VDP, FM/PSG at 48 kHz stereo, keyboard and XInput controller 1 on Windows', 'VDP em software, FM/PSG em 48 kHz estéreo, teclado e controle XInput 1 no Windows'),
        next: both('Native/Enhanced graphics; physical-device validation', 'Gráficos Native/Enhanced; validação com dispositivos físicos'),
      },
      {
        area: both('Profiles', 'Perfis'),
        done: both('Base NTSC-U non-TMSS cartridge machine', 'Máquina base de cartucho NTSC-U sem TMSS'),
        next: both('PAL, TMSS, regional/model revisions, SRAM/EEPROM persistence', 'PAL, TMSS, revisões regionais/de modelo, persistência de SRAM/EEPROM'),
      },
      {
        area: both('Expansions', 'Expansões'),
        done: both('Storage folders and architecture plan only', 'Apenas pastas de armazenamento e plano de arquitetura'),
        next: both('SVP, Mega-CD, 32X, CD+32X, Mega-Tech/Mega Play', 'SVP, Mega-CD, 32X, CD+32X, Mega-Tech/Mega Play'),
      },
    ],
    highlights: [
      {
        date: '2026-12-07',
        text: both('Golden Axe (World) (Rev A) runs through offline AOT on Windows x64: original title/menu and first-stage graphics, keyboard controls and sound confirmed by the maintainer.', 'Golden Axe (World) (Rev A) roda por AOT offline no Windows x64: título/menu original e gráficos da primeira fase, com controles pelo teclado e som confirmados pelo mantenedor.'),
      },
      {
        date: '2026-12-07',
        text: both('600 headless frames without an AOT miss: 6,844,428 native 68000 and 3,297,455 native Z80 instructions, 479,730 stereo PCM frames, reproducing the same frame and audio bytes.', '600 frames headless sem nenhuma ausência de AOT: 6.844.428 instruções nativas de 68000 e 3.297.455 de Z80, 479.730 frames de PCM estéreo, reproduzindo os mesmos bytes de imagem e áudio.'),
      },
      {
        date: '2026-12-07',
        text: both('Repository published with the native AOT execution pipeline, bilingual READMEs and its architecture plan.', 'Repositório publicado com o pipeline de execução AOT nativa, READMEs bilíngues e o plano de arquitetura.'),
      },
    ],
    platforms: [
      { name: 'Windows x64', state: 'evidence', note: both('Golden Axe observed running; first exposed profile', 'Golden Axe observado rodando; primeiro perfil disponível') },
      { name: 'Linux x64', state: 'planned', note: both('Goal; interactive adapter not implemented', 'Objetivo; adaptador interativo não implementado') },
      { name: 'macOS Apple Silicon', state: 'planned', note: both('Goal; interactive adapter not implemented', 'Objetivo; adaptador interativo não implementado') },
    ],
    shots: [],
    videos: [],
    bannerAlt: both('Official megadrive-native banner: concept art of a stylized 16-bit console and 68000 chip linked by circuit traces to a modern monitor; not a game screenshot.', 'Banner oficial do megadrive-native: arte conceitual de um console estilizado de 16 bits e um chip 68000 ligados por trilhas de circuito a um monitor moderno; não é uma captura de jogo.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Current scope', 'Escopo atual'), path: '#current-scope' },
      { label: both('Build and use', 'Build e uso'), path: '#build-and-use' },
      { label: both('Architecture', 'Arquitetura'), path: 'blob/main/docs/architecture.md' },
      { label: both('Third-party notices', 'Avisos de terceiros'), path: 'blob/main/THIRD_PARTY_NOTICES.md' },
      { label: both('Maintenance rules', 'Regras de manutenção'), path: 'blob/main/AGENTS.md' },
    ],
    contributing: null,
    license: both(
      'Original megadrive-native code is BSD-3-Clause. The pinned ares hardware is ISC; dependencies with noncommercial restrictions are excluded, and no redistributable binary package is produced yet.',
      'O código original do megadrive-native é BSD-3-Clause. O hardware do ares, em versão fixada, é ISC; dependências com restrições não comerciais são excluídas, e ainda não existe pacote binário redistribuível.',
    ),
    credits: both(
      'Hardware devices from ares (Near et al. and the ares team). PicoDrive, Genesis Plus GX, segagenesisrecomp, genrecomp and Musashi are technical references only — none of their restricted code is integrated.',
      'Dispositivos de hardware do ares (Near et al. e equipe do ares). PicoDrive, Genesis Plus GX, segagenesisrecomp, genrecomp e Musashi são apenas referências técnicas — nenhum código restrito deles é integrado.',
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
      'Offline 65C816 and SPC700 recompilation with one integrated hardware runtime for the Super Nintendo / Super Famicom.',
      'Recompilação offline de 65C816 e SPC700 com um único runtime de hardware integrado para o Super Nintendo / Super Famicom.',
    ),
    summary: both(
      'Prepares address-bound 65C816 and SPC700 operations ahead of time and runs them with one pinned ares hardware state: buses, clocks, DMA/HDMA, interrupts, PPU1/PPU2, memories and S-DSP. Homebrew Gothicvania runs; Super Mario World boots and produces output. No commercial game is certified playable.',
      'Prepara antecipadamente operações de 65C816 e SPC700 ligadas a endereços e as executa com um único estado de hardware do ares em versão fixada: barramentos, clocks, DMA/HDMA, interrupções, PPU1/PPU2, memórias e S-DSP. O homebrew Gothicvania roda; Super Mario World inicia e produz saída. Nenhum jogo comercial é certificado como jogável.',
    ),
    tech: both('65C816/SPC700 AOT · ares hardware · software PPU', 'AOT 65C816/SPC700 · hardware do ares · PPU em software'),
    status: { label: both('Experimental · first boots · no release', 'Experimental · primeiros boots · sem release'), tone: 'research' },
    intro: [
      both(
        'snes-native is an experimental C++20/CMake project for the Super Nintendo / Super Famicom. Original cartridge code is translated offline into native operations for the 65C816 and SPC700 and runs against one integrated hardware state taken from a pinned ares revision. The command-line tool imports and prepares content; no console dashboard is invented.',
        'O snes-native é um projeto experimental em C++20/CMake para o Super Nintendo / Super Famicom. O código original dos cartuchos é traduzido offline em operações nativas para o 65C816 e o SPC700 e roda sobre um único estado de hardware integrado, vindo de uma revisão fixada do ares. A ferramenta de linha de comando importa e prepara o conteúdo; nenhuma dashboard de console é inventada.',
      ),
      both(
        'There is no interpreter or JIT: an address that was not prepared stops the run with an explicit AOT miss. The current scope is standard cartridges without enhancement chips (LoROM, HiROM and ExHiROM recognized) on Windows x64, with a software PPU.',
        'Não há interpretador nem JIT: um endereço que não foi preparado interrompe a execução com uma ausência de AOT explícita. O escopo atual são cartuchos padrão sem chips de expansão (LoROM, HiROM e ExHiROM reconhecidos) no Windows x64, com PPU em software.',
      ),
    ],
    goals: [
      both('Commercial gameplay evidence beyond boot and output, with human-confirmed audio and physical input.', 'Evidência de gameplay comercial além de boot e saída, com áudio e entrada física confirmados por humanos.'),
      both('Certified in-game saves on top of the existing SRAM persistence contract.', 'Saves dentro do jogo certificados, sobre o contrato de persistência de SRAM já existente.'),
      both('Enhancement chips: Super FX, SA-1, DSP-n, CX4, S-DD1, SPC7110 and others.', 'Chips de expansão: Super FX, SA-1, DSP-n, CX4, S-DD1, SPC7110 e outros.'),
      both('Super Game Boy, Satellaview (BS-X) and Sufami Turbo.', 'Super Game Boy, Satellaview (BS-X) e Sufami Turbo.'),
      both('A Native/Enhanced graphics path; Linux x64 and macOS Apple Silicon.', 'Um caminho gráfico Native/Enhanced; Linux x64 e macOS Apple Silicon.'),
    ],
    pipeline: [
      {
        title: both('Import your cartridge', 'Importe seu cartucho'),
        body: both('Your own .sfc dump is validated, its mapping (LoROM, HiROM or ExHiROM) recognized and identified by SHA-256.', 'Seu próprio dump .sfc é validado, seu mapeamento (LoROM, HiROM ou ExHiROM) reconhecido e identificado por SHA-256.'),
      },
      {
        title: both('Prepare offline', 'Preparação offline'),
        body: both('65C816 and SPC700 code is translated ahead of time into address-bound native operations. The 64-byte SPC700 IPL ROM you supply is required.', 'O código de 65C816 e SPC700 é traduzido antecipadamente em operações nativas ligadas a endereços. A IPL ROM de 64 bytes do SPC700, fornecida por você, é obrigatória.'),
      },
      {
        title: both('One hardware state', 'Um estado de hardware'),
        body: both('Native code runs with pinned ares buses, clocks, DMA/HDMA, NMI/IRQ, PPU1/PPU2, memories and S-DSP in one session.', 'O código nativo roda com barramentos, clocks, DMA/HDMA, NMI/IRQ, PPU1/PPU2, memórias e S-DSP do ares, em versão fixada, numa única sessão.'),
      },
      {
        title: both('Explicit misses', 'Ausências explícitas'),
        body: both('An unprepared address exits with code 3 (AOT_MISS); running the preparation again covers it. Nothing falls back to interpretation.', 'Um endereço não preparado encerra com código 3 (AOT_MISS); rodar a preparação de novo o cobre. Nada recai em interpretação.'),
      },
    ],
    matrix: [
      {
        area: both('Gothicvania (homebrew)', 'Gothicvania (homebrew)'),
        done: both('600 frames with no fallback: 331,201 native 65C816 and 2,357,323 SPC700 operations; with recorded input, level graphics, jump/attack and Game Over observed; Windows window/audio session', '600 frames sem fallback: 331.201 operações nativas de 65C816 e 2.357.323 de SPC700; com entrada gravada, gráficos da fase, pulo/ataque e Game Over observados; sessão com janela/áudio no Windows'),
        next: both('Human-confirmed audio and physical input', 'Áudio e entrada física confirmados por humanos'),
      },
      {
        area: both('Super Mario World (USA)', 'Super Mario World (USA)'),
        done: both('After preparation, 600 frames with 8,109,513 native 65C816 and 2,651,437 SPC700 operations — boot/output evidence', 'Após a preparação, 600 frames com 8.109.513 operações nativas de 65C816 e 2.651.437 de SPC700 — evidência de boot/saída'),
        next: both('Gameplay evidence; not certified playable', 'Evidência de gameplay; não certificado como jogável'),
      },
      {
        area: both('Saves and reset', 'Saves e reset'),
        done: both('SRAM persistence contract check (2,048 bytes); hardware Reset path', 'Verificação do contrato de persistência de SRAM (2.048 bytes); caminho de Reset do hardware'),
        next: both('Certified in-game saves', 'Saves dentro do jogo certificados'),
      },
      {
        area: both('Cartridges', 'Cartuchos'),
        done: both('Standard cartridges without enhancement chips; LoROM, HiROM and ExHiROM', 'Cartuchos padrão sem chips de expansão; LoROM, HiROM e ExHiROM'),
        next: both('Super FX, SA-1, DSP-n, CX4, S-DD1, SPC7110, SGB, BS-X, Sufami Turbo', 'Super FX, SA-1, DSP-n, CX4, S-DD1, SPC7110, SGB, BS-X, Sufami Turbo'),
      },
      {
        area: both('Video', 'Vídeo'),
        done: both('Software PPU', 'PPU em software'),
        next: both('Native/Enhanced graphics', 'Gráficos Native/Enhanced'),
      },
    ],
    highlights: [
      {
        date: '2026-12-07',
        text: both('Homebrew Gothicvania runs 600 frames through offline AOT with no fallback; with recorded input, jump/attack and Game Over are observed.', 'O homebrew Gothicvania roda 600 frames por AOT offline sem fallback; com entrada gravada, pulo/ataque e Game Over são observados.'),
      },
      {
        date: '2026-12-07',
        text: both('Super Mario World (USA) boots and produces output for 600 frames after preparation — boot evidence, not gameplay.', 'Super Mario World (USA) inicia e produz saída por 600 frames após a preparação — evidência de boot, não de gameplay.'),
      },
      {
        date: '2026-12-07',
        text: both('Repository published with offline SNES AOT execution on a shared hardware runtime and bilingual READMEs.', 'Repositório publicado com execução AOT offline de SNES sobre um runtime de hardware compartilhado e READMEs bilíngues.'),
      },
    ],
    platforms: [
      { name: 'Windows x64', state: 'evidence', note: both('Homebrew and boot evidence; first target', 'Evidência com homebrew e de boot; primeiro alvo') },
      { name: 'Linux x64', state: 'planned', note: both('Target; not implemented', 'Alvo; não implementado') },
      { name: 'macOS Apple Silicon', state: 'planned', note: both('Target; not implemented', 'Alvo; não implementado') },
    ],
    shots: [
      {
        id: 'gothicvania',
        kind: 'capture',
        title: both('Gothicvania (homebrew)', 'Gothicvania (homebrew)'),
        caption: both(
          'Frame 180 of Gothicvania v1.0.0, a homebrew by Tom D with CC0 art adapted from ansimuz, running through snes-native. Not a commercial game.',
          'Frame 180 do Gothicvania v1.0.0, um homebrew de Tom D com arte CC0 adaptada de ansimuz, rodando pelo snes-native. Não é um jogo comercial.',
        ),
      },
    ],
    videos: [],
    bannerAlt: both('Official snes-native banner: concept art of a Super Nintendo console and controller with chip labels; not a game screenshot.', 'Banner oficial do snes-native: arte conceitual de um console e controle Super Nintendo com rótulos de chips; não é uma captura de jogo.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Build and use', 'Build e uso'), path: '#build-and-use' },
      { label: both('Scope', 'Escopo'), path: '#scope' },
      { label: both('Architecture', 'Arquitetura'), path: 'blob/main/docs/architecture.md' },
      { label: both('Evidence', 'Evidências'), path: 'blob/main/docs/evidence.md' },
      { label: both('Third-party notices', 'Avisos de terceiros'), path: 'blob/main/THIRD_PARTY_NOTICES.md' },
      { label: both('Maintenance rules', 'Regras de manutenção'), path: 'blob/main/AGENTS.md' },
    ],
    contributing: null,
    license: both(
      'Original snes-native code is BSD-3-Clause. The pinned ares hardware is ISC. No redistributable binary package is produced yet.',
      'O código original do snes-native é BSD-3-Clause. O hardware do ares, em versão fixada, é ISC. Ainda não existe pacote binário redistribuível.',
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
      'The research stage of a native PSP runtime: offline Allegrex/VFPU recompilation and the original firmware and XMB as the goal.',
      'A fase de pesquisa de um runtime nativo de PSP: recompilação offline de Allegrex/VFPU e o firmware e a XMB originais como objetivo.',
    ),
    summary: both(
      'A research project targeting one integrated PlayStation Portable runtime, generic offline Allegrex/VFPU AOT and the original firmware/XMB. Today it holds a reference audit and architecture proposals only — no runtime, recompiler, launcher, build target, firmware boot or gameplay exists yet.',
      'Um projeto de pesquisa que mira um único runtime integrado de PlayStation Portable, AOT offline genérico de Allegrex/VFPU e o firmware/XMB originais. Hoje contém apenas uma auditoria de referências e propostas de arquitetura — ainda não existe runtime, recompilador, launcher, alvo de build, boot de firmware nem gameplay.',
    ),
    tech: both('Allegrex/VFPU AOT (planned) · original XMB goal', 'AOT Allegrex/VFPU (planejado) · XMB original como meta'),
    status: { label: both('Architecture audit · no runtime yet', 'Auditoria de arquitetura · ainda sem runtime'), tone: 'research' },
    intro: [
      both(
        'psp-native aims to run original PlayStation Portable software through static ahead-of-time recompilation inside one integrated runtime, booting the user’s own firmware into the original XMB/VSH — no recreated shell.',
        'O psp-native busca executar software original de PlayStation Portable por recompilação estática antecipada dentro de um único runtime integrado, iniciando o firmware do próprio usuário até a XMB/VSH original — sem shell recriado.',
      ),
      both(
        'Current status: reference audit and architecture proposals only. Nothing has been implemented or validated, no models are certified, and the implementation choices await maintainer approval. There are no build or run commands because no executable exists.',
        'Status atual: apenas auditoria de referências e propostas de arquitetura. Nada foi implementado ou validado, nenhum modelo é certificado e as escolhas de implementação aguardam aprovação do mantenedor. Não há comandos de build ou execução porque não existe executável.',
      ),
    ],
    goals: [
      both('Required experience: POWER ON → original firmware → original XMB/VSH → native game → HOME → original XMB.', 'Experiência exigida: POWER ON → firmware original → XMB/VSH original → jogo nativo → HOME → XMB original.'),
      both('First milestone: original software progressing with guest-produced video, audible audio and working input.', 'Primeiro marco: software original progredindo com vídeo produzido pelo guest, áudio audível e entrada funcionando.'),
      both('Next milestone: original XMB → prepared game → HOME → original XMB, with persistent saves.', 'Marco seguinte: XMB original → jogo preparado → HOME → XMB original, com saves persistentes.'),
      both('Distinct hardware profiles for PSP-1000, PSP-2000, PSP-3000, PSP Go and PSP Street.', 'Perfis de hardware distintos para PSP-1000, PSP-2000, PSP-3000, PSP Go e PSP Street.'),
      both('Windows x64 first, then Linux x64 and macOS Apple Silicon.', 'Windows x64 primeiro, depois Linux x64 e macOS Apple Silicon.'),
    ],
    pipeline: [
      {
        title: both('Audit references', 'Auditar referências'),
        body: both('PSPRecomp, psprecomp, PSPSDK, PPSSPP and pspautotests are audited as references; none is integrated, and PPSSPP is not the execution engine.', 'PSPRecomp, psprecomp, PSPSDK, PPSSPP e pspautotests são auditados como referências; nenhum é integrado, e o PPSSPP não é o motor de execução.'),
      },
      {
        title: both('Approve the architecture', 'Aprovar a arquitetura'),
        body: both('Concrete proposals await maintainer approval before any runtime integration; an empty build target would not establish functionality.', 'Propostas concretas aguardam aprovação do mantenedor antes de qualquer integração de runtime; um alvo de build vazio não estabeleceria funcionalidade.'),
      },
      {
        title: both('Prepare modules offline (planned)', 'Preparar módulos offline (planejado)'),
        body: both('Original modules are to be compiled into native artifacts ahead of time, with no JIT or silent interpreter fallback; unknown code variants stop explicitly.', 'Módulos originais serão compilados em artefatos nativos antecipadamente, sem JIT nem fallback silencioso para interpretador; variantes de código desconhecidas param explicitamente.'),
      },
      {
        title: both('Original firmware and XMB (planned)', 'Firmware e XMB originais (planejado)'),
        body: both('The user’s own firmware code and resources run the original XMB; direct boot uses the same machine, service and storage contracts.', 'O código e os recursos do firmware do próprio usuário executam a XMB original; o boot direto usa os mesmos contratos de máquina, serviços e armazenamento.'),
      },
    ],
    matrix: [
      {
        area: both('Allegrex / VFPU', 'Allegrex / VFPU'),
        done: both('Reference audit and architecture proposal', 'Auditoria de referências e proposta de arquitetura'),
        next: both('Offline AOT after approval', 'AOT offline após aprovação'),
      },
      {
        area: both('Media Engine, GE / display', 'Media Engine, GE / display'),
        done: both('Listed as required components; not implemented', 'Listados como componentes exigidos; não implementados'),
        next: both('Integrated hardware runtime', 'Runtime de hardware integrado'),
      },
      {
        area: both('Kernel, threads, PRX / NIDs', 'Kernel, threads, PRX / NIDs'),
        done: both('Listed as required components; not implemented', 'Listados como componentes exigidos; não implementados'),
        next: both('Services shared by XMB and direct boot', 'Serviços compartilhados entre XMB e boot direto'),
      },
      {
        area: both('Firmware and XMB', 'Firmware e XMB'),
        done: both('Required experience defined; no boot', 'Experiência exigida definida; sem boot'),
        next: both('Original firmware → original XMB → game → HOME', 'Firmware original → XMB original → jogo → HOME'),
      },
      {
        area: both('Hardware profiles', 'Perfis de hardware'),
        done: both('Profile matrix documented; no models certified', 'Matriz de perfis documentada; nenhum modelo certificado'),
        next: both('PSP-1000, 2000, 3000, Go and Street', 'PSP-1000, 2000, 3000, Go e Street'),
      },
    ],
    highlights: [
      {
        date: '2026-12-07',
        text: both('Repository published with a PSP reference audit, a proposed native architecture and bilingual READMEs. No runtime yet.', 'Repositório publicado com uma auditoria de referências de PSP, uma proposta de arquitetura nativa e READMEs bilíngues. Ainda sem runtime.'),
      },
    ],
    platforms: [
      { name: 'Windows x64', state: 'planned', note: both('First target; no executable yet', 'Primeiro alvo; ainda sem executável') },
      { name: 'Linux x64', state: 'planned', note: both('Follows Windows', 'Depois do Windows') },
      { name: 'macOS Apple Silicon', state: 'planned', note: both('Follows Windows', 'Depois do Windows') },
    ],
    shots: [],
    videos: [],
    bannerAlt: both('Official psp-native banner: concept art of a PSP handheld with an XMB-style screen; not a screenshot from psp-native.', 'Banner oficial do psp-native: arte conceitual de um portátil PSP com tela no estilo XMB; não é uma captura do psp-native.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Architecture', 'Arquitetura'), path: 'blob/main/docs/architecture.md' },
      { label: both('Hardware profiles', 'Perfis de hardware'), path: 'blob/main/docs/architecture.md#hardware-profiles' },
      { label: both('Decisions awaiting approval', 'Decisões aguardando aprovação'), path: 'blob/main/docs/architecture.md#decisions-awaiting-approval' },
      { label: both('Reference audit', 'Auditoria de referências'), path: 'blob/main/docs/reference-audit.md' },
      { label: both('Validation', 'Validação'), path: 'blob/main/docs/testing.md' },
      { label: both('Third-party notices', 'Avisos de terceiros'), path: 'blob/main/THIRD_PARTY_NOTICES.md' },
    ],
    contributing: null,
    license: both(
      'Own psp-native code and documentation are BSD-3-Clause. No third-party dependency is integrated yet; no firmware, games, keys or dumps are distributed.',
      'O código e a documentação próprios do psp-native são BSD-3-Clause. Nenhuma dependência de terceiros foi integrada ainda; nenhum firmware, jogo, chave ou dump é distribuído.',
    ),
    credits: both(
      'Audited as references only: Jessica PSPRecomp (MIT), sp00nznet psprecomp (MIT), PSPSDK, PPSSPP (GPL v2) and hrydgard pspautotests.',
      'Auditados apenas como referência: Jessica PSPRecomp (MIT), sp00nznet psprecomp (MIT), PSPSDK, PPSSPP (GPL v2) e hrydgard pspautotests.',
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
      'The research stage of a native PS Vita runtime: generic offline ARM recompilation with the original firmware and LiveArea as the goal.',
      'A fase de pesquisa de um runtime nativo de PS Vita: recompilação ARM offline genérica com o firmware e a LiveArea originais como objetivo.',
    ),
    summary: both(
      'Research toward a single C++20/CMake runtime for PS Vita 1000, PS Vita 2000 and PlayStation TV. Today it holds a reference audit and architecture proposals only — no recompiler, runtime, launcher or original software execution exists yet, and no model, firmware or game is certified.',
      'Pesquisa rumo a um único runtime em C++20/CMake para PS Vita 1000, PS Vita 2000 e PlayStation TV. Hoje contém apenas uma auditoria de referências e propostas de arquitetura — ainda não existe recompilador, runtime, launcher nem execução de software original, e nenhum modelo, firmware ou jogo é certificado.',
    ),
    tech: both('ARM/Thumb-2 AOT (planned) · original LiveArea goal', 'AOT ARM/Thumb-2 (planejado) · LiveArea original como meta'),
    status: { label: both('Architecture audit · no runtime yet', 'Auditoria de arquitetura · ainda sem runtime'), tone: 'research' },
    intro: [
      both(
        'psvita-native aims to run original PlayStation Vita software through generic offline native recompilation inside one compatibility runtime, booting the user’s own firmware into the original LiveArea. The management launcher imports and prepares content; it must not recreate LiveArea.',
        'O psvita-native busca executar software original de PlayStation Vita por recompilação nativa offline genérica dentro de um único runtime de compatibilidade, iniciando o firmware do próprio usuário até a LiveArea original. O launcher de gerenciamento importa e prepara o conteúdo; ele não pode recriar a LiveArea.',
      ),
      both(
        'Current status: reference audit and architecture proposals. No Vita software has executed in psvita-native, and decisions D1–D6 await maintainer approval. There is no Vita build or run command yet; the only check validates repository links and audit metadata.',
        'Status atual: auditoria de referências e propostas de arquitetura. Nenhum software de Vita foi executado no psvita-native, e as decisões D1–D6 aguardam aprovação do mantenedor. Ainda não há comando de build ou execução de Vita; a única verificação valida links e metadados da auditoria.',
      ),
    ],
    goals: [
      both('Required experience: POWER ON → original firmware → original LiveArea → game → PS button → LiveArea → resume or close.', 'Experiência exigida: POWER ON → firmware original → LiveArea original → jogo → botão PS → LiveArea → retomar ou fechar.'),
      both('First functional path: authorized homebrew with guest-produced video and audio and working input.', 'Primeiro caminho funcional: homebrew autorizado com vídeo e áudio produzidos pelo guest e entrada funcionando.'),
      both('Original and Native/Enhanced GPU paths sharing the same guest state, preserving original effects and timing.', 'Caminhos de GPU Original e Native/Enhanced compartilhando o mesmo estado do guest, preservando efeitos e temporização originais.'),
      both('Distinct profiles for PCH-1000 OLED, PCH-2000 Slim and PlayStation TV.', 'Perfis distintos para PCH-1000 OLED, PCH-2000 Slim e PlayStation TV.'),
      both('Windows x64 first, then Linux x64 and macOS Apple Silicon.', 'Windows x64 primeiro, depois Linux x64 e macOS Apple Silicon.'),
    ],
    pipeline: [
      {
        title: both('Audit references', 'Auditar referências'),
        body: both('Vita3K, vitarecomp, Project Nativ, VitaRT and VitaSDK are audited at pinned revisions. None is integrated; their results are not compatibility evidence here.', 'Vita3K, vitarecomp, Project Nativ, VitaRT e VitaSDK são auditados em revisões fixadas. Nenhum é integrado; os resultados deles não são evidência de compatibilidade aqui.'),
      },
      {
        title: both('Approve D1–D6', 'Aprovar D1–D6'),
        body: both('Six concrete proposals — translator reuse, firmware/HLE boundary, GXM/USSE graphics, scheduling, dynamic code and first corpus — await maintainer approval.', 'Seis propostas concretas — reaproveitamento do tradutor, fronteira firmware/HLE, gráficos GXM/USSE, escalonamento, código dinâmico e primeiro corpus — aguardam aprovação do mantenedor.'),
      },
      {
        title: both('Prepare offline (planned)', 'Preparação offline (planejado)'),
        body: both('ARM/Thumb and VFP/NEON code, relocations and imports are to be prepared and compiled ahead of time. No JIT or silent interpreter fallback; unknown variants stop.', 'Código ARM/Thumb e VFP/NEON, relocações e imports serão preparados e compilados antecipadamente. Sem JIT nem fallback silencioso para interpretador; variantes desconhecidas param.'),
      },
      {
        title: both('Homebrew, then LiveArea (planned)', 'Homebrew, depois LiveArea (planejado)'),
        body: both('Authorized homebrew drawing, playing audio and reacting to input comes first; original LiveArea → app → PS → LiveArea follows on the same contracts.', 'Homebrew autorizado desenhando, tocando áudio e reagindo à entrada vem primeiro; LiveArea original → app → PS → LiveArea vem depois, sobre os mesmos contratos.'),
      },
    ],
    matrix: [
      {
        area: both('ARM / Thumb-2 / VFP / NEON', 'ARM / Thumb-2 / VFP / NEON'),
        done: both('Reference audit and proposal D1', 'Auditoria de referências e proposta D1'),
        next: both('Offline AOT after approval', 'AOT offline após aprovação'),
      },
      {
        area: both('SGX543MP4+ / GXM / USSE', 'SGX543MP4+ / GXM / USSE'),
        done: both('Proposal D3; not implemented', 'Proposta D3; não implementado'),
        next: both('Original graphics with offline-prepared shaders', 'Gráficos originais com shaders preparados offline'),
      },
      {
        area: both('Homebrew corpus', 'Corpus de homebrew'),
        done: both('VitaSDK sources reviewed as candidates; nothing imported or prepared', 'Fontes do VitaSDK revisadas como candidatas; nada importado ou preparado'),
        next: both('Video, audible audio and input from authorized homebrew', 'Vídeo, áudio audível e entrada a partir de homebrew autorizado'),
      },
      {
        area: both('Firmware and LiveArea', 'Firmware e LiveArea'),
        done: both('Required experience defined; no firmware supplied or modules inventoried', 'Experiência exigida definida; nenhum firmware fornecido nem módulos inventariados'),
        next: both('Original LiveArea → app → PS → resume/close', 'LiveArea original → app → PS → retomar/fechar'),
      },
      {
        area: both('Hardware profiles', 'Perfis de hardware'),
        done: both('Profile matrix documented; no models certified', 'Matriz de perfis documentada; nenhum modelo certificado'),
        next: both('PCH-1000, PCH-2000 and PlayStation TV', 'PCH-1000, PCH-2000 e PlayStation TV'),
      },
    ],
    highlights: [
      {
        date: '2026-12-07',
        text: both('Repository published with a Vita reference audit, architecture proposals D1–D6 and bilingual READMEs. No Vita software has executed yet.', 'Repositório publicado com uma auditoria de referências de Vita, as propostas de arquitetura D1–D6 e READMEs bilíngues. Nenhum software de Vita foi executado ainda.'),
      },
    ],
    platforms: [
      { name: 'Windows x64', state: 'planned', note: both('Initial target; no executable yet', 'Alvo inicial; ainda sem executável') },
      { name: 'Linux x64', state: 'planned', note: both('Future target', 'Alvo futuro') },
      { name: 'macOS Apple Silicon', state: 'planned', note: both('Future target', 'Alvo futuro') },
    ],
    shots: [],
    videos: [],
    bannerAlt: both('Official psvita-native banner: concept art of a PS Vita handheld, an ARM chip and an offline AOT flow; not a screenshot of firmware, LiveArea or a game.', 'Banner oficial do psvita-native: arte conceitual de um portátil PS Vita, um chip ARM e um fluxo de AOT offline; não é uma captura de firmware, LiveArea ou jogo.'),
    bannerIsConcept: true,
    docs: [
      { label: both('Architecture', 'Arquitetura'), path: 'blob/main/docs/architecture.md' },
      { label: both('Decisions awaiting approval', 'Decisões aguardando aprovação'), path: 'blob/main/docs/architecture.md#decisions-awaiting-approval' },
      { label: both('Compatibility and blockers', 'Compatibilidade e bloqueios'), path: 'blob/main/docs/compatibility.md' },
      { label: both('Reference audit', 'Auditoria de referências'), path: 'blob/main/docs/reference-audit.md' },
      { label: both('Testing', 'Testes'), path: 'blob/main/docs/testing.md' },
      { label: both('Third-party notices', 'Avisos de terceiros'), path: 'blob/main/THIRD_PARTY_NOTICES.md' },
    ],
    contributing: 'blob/main/CONTRIBUTING.md',
    license: both(
      'Original psvita-native code and documentation are BSD-3-Clause. No third-party dependency is integrated; no firmware, games or keys are distributed.',
      'O código e a documentação originais do psvita-native são BSD-3-Clause. Nenhuma dependência de terceiros é integrada; nenhum firmware, jogo ou chave é distribuído.',
    ),
    credits: both(
      'Audited as references only: Vita3K (GPL v2), sp00nznet vitarecomp (MIT), Project Nativ (GPL v2), the God of War HD Collection / VitaRT proof of concept (license unconfirmed) and VitaSDK.',
      'Auditados apenas como referência: Vita3K (GPL v2), sp00nznet vitarecomp (MIT), Project Nativ (GPL v2), a prova de conceito God of War HD Collection / VitaRT (licença não confirmada) e VitaSDK.',
    ),
  },

];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

type MediaEntry = {
  banner: { width: number; height: number; source: string };
  shots: Record<string, { width: number; height: number; source: string }>;
};
export const mediaFor = (slug: Slug) => (media as Record<string, MediaEntry>)[slug];

export const repoUrl = (slug: Slug) => `https://github.com/fabegalo/${slug}`;
export const repoLink = (slug: Slug, path: string) =>
  path.startsWith('#') ? `${repoUrl(slug)}${path}` : `${repoUrl(slug)}/${path}`;
