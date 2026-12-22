/**
 * Getting-started tutorials. Every step and command comes from the project's
 * own README and guides on `main` (reviewed 22 Dec 2026). Do not add steps, platforms or
 * expectations the repositories do not document.
 */
import type { L, Slug } from './projects';

export interface Code {
  /** Short label shown above the block (shell / platform). */
  label: string;
  text: string;
}
export interface StepLink {
  label: L;
  /** Official source only: never a mirror or a rehosted copy. */
  href: string;
  meta: L;
}
export interface Step {
  title: L;
  body: L;
  code?: Code[];
  links?: StepLink[];
  /** Short caveat shown under the links. */
  note?: L;
}
export interface Tutorial {
  slug: Slug;
  audience: 'users' | 'developers';
  platform: L;
  requirements: L[];
  steps: Step[];
  /** What a successful run means and what it does not. */
  expect: L[];
  extra?: { title: L; rows: { key: string; value: L }[] };
  docs: { label: L; path: string }[];
}

const both = (en: string, pt: string): L => ({ en, pt });

export const tutorials: Tutorial[] = [
  {
    slug: 'x360-native',
    audience: 'users',
    platform: both('Windows x64 (packages also exist for Windows ARM64, Linux and macOS)', 'Windows x64 (também há pacotes para Windows ARM64, Linux e macOS)'),
    requirements: [
      both('Only Windows x64 has a verified dashboard-to-game session. Other packages pass build checks.', 'Só o Windows x64 tem uma sessão validada da dashboard ao jogo. Os demais pacotes passaram nos testes de compilação.'),
      both('A Direct3D 12 GPU for Xenos, the primary renderer. The Native renderer is experimental.', 'GPU com Direct3D 12 para o Xenos, renderizador principal. O Native é experimental.'),
      both('Dashboard 17559, two fonts from your console (step 3) and games you own and may use. The package includes no Xbox content.', 'Dashboard 17559, duas fontes do seu console (passo 3) e jogos próprios de uso autorizado. O pacote não inclui conteúdo do Xbox.'),
      both('Internet access for the first preparation. The launcher asks before downloading the pinned build tools.', 'Internet na primeira preparação. O aplicativo pede autorização antes de baixar as versões fixadas das ferramentas.'),
      both('For missing C++ components, the launcher offers Microsoft’s official installer.', 'Se faltarem componentes C++, o aplicativo oferece o instalador oficial da Microsoft.'),
    ],
    steps: [
      {
        title: both('Download the release for your system', 'Baixe a release do seu sistema'),
        body: both('Under Assets in the latest release, choose the archive for your system. Avoid GitHub’s “Source code” archive.', 'Em Assets da versão mais recente, escolha o arquivo do seu sistema. Evite o arquivo “Source code” do GitHub.'),
      },
      {
        title: both('Extract and start the launcher', 'Extraia e abra o launcher'),
        body: both('Extract everything into an empty folder. Keep data/ beside the launcher for your library, builds and settings. On macOS, open the launcher from Terminal because the package is unnotarized.', 'Extraia tudo em uma pasta vazia. Mantenha data/ ao lado do aplicativo para guardar biblioteca, compilações e ajustes. No macOS, abra pelo Terminal, pois o pacote não é notarizado.'),
        code: [
          { label: 'Windows', text: 'x360-native.exe' },
          { label: 'Linux (X11 / Wayland) · macOS', text: './x360-native' },
        ],
      },
      {
        title: both('Get the Dashboard 17559 files', 'Consiga os arquivos da Dashboard 17559'),
        body: both('Download Microsoft’s USB update (17559, November 2019) and keep the ZIP intact. The update omits XenonJKLatin.xtt and XenonCLatin.xtt. Obtain both fonts from your own console’s flash memory. Microsoft offers no official download for them.', 'Baixe a atualização USB da Microsoft (17559, novembro de 2019) e mantenha o ZIP intacto. Obtenha XenonJKLatin.xtt e XenonCLatin.xtt da memória flash do seu console. As fontes não vêm na atualização nem têm download oficial.'),
        links: [
          {
            label: both('How to get a new Xbox 360 update', 'Como obter uma nova atualização do Xbox 360'),
            href: 'https://support.xbox.com/help/xbox-360/console/system-updates-info',
            meta: both('Xbox Support · “Copy to a USB flash drive”', 'Suporte Xbox · “Copy to a USB flash drive”'),
          },
          {
            label: both('SystemUpdate_17559_USB.zip', 'SystemUpdate_17559_USB.zip'),
            href: 'https://www.xbox.com/system-update-usb',
            meta: both('Direct from Microsoft · about 116 MB', 'Direto da Microsoft · cerca de 116 MB'),
          },
        ],
        note: both('The Microsoft links cover only the update. This site hosts no Xbox files. Avoid third-party copies. The launcher accepts only SHA-256 hashes matching profile 17559.', 'Os links da Microsoft cobrem só a atualização. Este site não hospeda arquivos do Xbox. Evite cópias de terceiros. O aplicativo só aceita arquivos com SHA-256 correspondente ao perfil 17559.'),
      },
      {
        title: both('Import the dashboard, then your games', 'Importe a dashboard e depois seus jogos'),
        body: both('Add the ZIP or extracted $SystemUpdate folder and both fonts. Then import disc images, extracted discs or STFS packages. The launcher checks SHA-256 hashes and lists missing files. Preparation requires the complete dashboard.', 'Adicione o ZIP ou a pasta $SystemUpdate extraída e as duas fontes. Importe imagens de disco, discos extraídos ou pacotes STFS. O aplicativo verifica os hashes SHA-256 e lista os arquivos ausentes. A preparação exige a dashboard completa.'),
      },
      {
        title: both('Prepare', 'Prepare'),
        body: both('Prepare the dashboard before the games. Local compilation can take several minutes per item. Later runs reuse the tools.', 'Prepare a dashboard antes dos jogos. A compilação local pode levar vários minutos por item. As próximas preparações reutilizam as ferramentas.'),
      },
      {
        title: both('Start the original dashboard', 'Inicie a dashboard original'),
        body: both('Start the Xbox 360 from the launcher. After the original intro, open My Games and select a prepared game. To return, choose Xbox Home in the Guide.', 'Inicie o Xbox 360 pelo aplicativo. Após a abertura original, entre em My Games e escolha um jogo preparado. Para voltar, selecione Xbox Home no Guia.'),
      },
    ],
    expect: [
      both('Reached so far: the original Dashboard 17559 with My Games, profiles and the Guide; Castle Crashers, Forza Horizon, Minecraft, Forza Horizon 2 and Motocross Madness get to menus or gameplay. No game is certified as Playable.', 'Alcançado até agora: a Dashboard 17559 original com Meus Jogos, perfis e o Guide; Castle Crashers, Forza Horizon, Minecraft, Forza Horizon 2 e Motocross Madness chegam a menus ou gameplay. Nenhum jogo é certificado como jogável.'),
      both('Preparation does not guarantee compatibility. Check your exact game revision in the matrix.', 'A preparação não garante compatibilidade. Confira a versão exata do jogo na matriz.'),
      both('The launcher offers stable GitHub updates that preserve profiles, saves and imports. For manual updates, back up data/ and extract to a new folder. SDK or runtime changes may require a new preparation.', 'O aplicativo oferece versões estáveis do GitHub e preserva perfis, saves e importações. Para atualizar manualmente, faça backup de data/ e extraia em outra pasta. Mudanças no SDK ou runtime podem exigir nova preparação.'),
      both('Storage breaks down disk use and asks before cleanup. Back up user data verifies profiles, saves and content with SHA-256. Use Import backup to restore them on another PC.', 'Storage mostra o uso por categoria e pede confirmação antes da limpeza. Back up user data verifica a cópia dos perfis, saves e conteúdo com SHA-256. Use Import backup para restaurar em outro PC.'),
      both('First use on a clean Windows install is not yet verified.', 'O primeiro uso em uma instalação limpa do Windows ainda não foi verificado.'),
      both('Deep folders with Unicode names work on Windows. A network share, or a file system without junctions, can import but not prepare titles.', 'Pastas profundas com nomes Unicode funcionam no Windows. Um compartilhamento de rede, ou um sistema de arquivos sem junctions, consegue importar, mas não preparar títulos.'),
    ],
    docs: [
      { label: both('Download section of the README', 'Seção de download do README'), path: '#getting-started' },
      { label: both('Compatibility matrix', 'Matriz de compatibilidade'), path: 'blob/main/docs/compatibility.md' },
      { label: both('Preparation guide (Portuguese)', 'Guia de preparação'), path: 'blob/main/docs/guides/desktop-preparation.md' },
      { label: both('Content layout (Portuguese)', 'Organização do conteúdo'), path: 'blob/main/docs/guides/content-layout.md' },
      { label: both('Build guide (developers)', 'Guia de build (desenvolvedores)'), path: 'blob/main/docs/guides/BUILDING.md' },
    ],
  },

  {
    slug: 'ps2-native',
    audience: 'users',
    platform: both('Windows x64 (alpha packages also exist for Windows ARM64, Linux and macOS)', 'Windows x64 (também há pacotes alpha para Windows ARM64, Linux e macOS)'),
    requirements: [
      both('Games were tested on Windows 11 x64 with an RTX 4070. Other platforms have CI builds only.', 'Os testes com jogos usaram Windows 11 x64 e RTX 4070. As demais plataformas têm apenas builds de CI.'),
      both('A GPU with a Vulkan driver, for Fidelity mode.', 'Uma GPU com driver Vulkan, para o modo Fidelity.'),
      both('Your own BIOS and disc images. None are included.', 'Sua própria BIOS e suas imagens de disco. Nada disso vem incluído.'),
      both('On Windows, MSVC build tools and the Windows SDK.', 'No Windows, ferramentas de compilação MSVC e Windows SDK.'),
    ],
    steps: [
      {
        title: both('Download and extract the package', 'Baixe e extraia o pacote'),
        body: both('Pick the archive for your OS and CPU. Extract all files. On Windows, you can run the included verifier.', 'Escolha o arquivo do seu sistema e processador. Extraia tudo. No Windows, você pode usar o verificador incluído.'),
        code: [{ label: 'Windows', text: 'tools\\python\\python.exe verify-package.py .' }],
      },
      {
        title: both('Start the launcher', 'Abra o launcher'),
        body: both('If components are missing, choose Configure and continue. The launcher downloads Microsoft’s installer with MSVC and the Windows SDK selected. Preparation resumes after verification.', 'Se faltarem componentes, escolha Configure and continue. O aplicativo baixa o instalador da Microsoft com MSVC e Windows SDK selecionados. A preparação só continua após a verificação.'),
        code: [
          { label: 'Windows', text: 'ps2-native.exe' },
          { label: 'Linux', text: './ps2n --check-setup\n./ps2-native' },
          { label: 'macOS', text: 'ps2-native.app/Contents/MacOS/ps2n --check-setup' },
        ],
      },
      {
        title: both('Import a BIOS and a disc, then Play', 'Importe uma BIOS e um disco e aperte Play'),
        body: both('Match the console profile to your BIOS, then use Play or the console actions. The first compilation can take several minutes and several GiB.', 'Escolha o perfil de console correspondente à BIOS e use Play ou as ações do console. A primeira compilação pode levar vários minutos e ocupar vários GiB.'),
      },
    ],
    expect: [
      both('God of War, Shadow of the Colossus and Super Bust-A-Move are in the verified set. Killzone runs below original speed and is outside it. Complete games and stable frame rates are not certified.', 'God of War, Shadow of the Colossus e Super Bust-A-Move estão no conjunto verificado. Killzone roda abaixo da velocidade original e fica fora dele. Jogos completos e taxas de quadros estáveis não são certificados.'),
      both('Data lives in %LOCALAPPDATA%/ps2-native on Windows. Memory cards and NVM are in its console/ folder: never delete it to clear a build cache.', 'Os dados ficam em %LOCALAPPDATA%/ps2-native no Windows. Memory cards e NVM ficam na pasta console/ dele: nunca a apague para limpar cache de build.'),
      both('A complete install on a clean Windows system has not been validated yet.', 'A instalação completa num Windows limpo ainda não foi validada.'),
    ],
    docs: [
      { label: both('Getting started', 'Primeiros passos'), path: '#getting-started' },
      { label: both('Launcher', 'Launcher'), path: 'blob/main/docs/LAUNCHER.md' },
      { label: both('Evidence and limitations', 'Evidências e limitações'), path: 'blob/main/docs/NEXT-TASK.md' },
      { label: both('Build from source (README)', 'Compilar a partir do código (README)'), path: '#build-and-test' },
    ],
  },
  {
    slug: 'xone-native',
    audience: 'developers',
    platform: both('Local dashboard on Windows x64', 'Dashboard local no Windows x64'),
    requirements: [
      both('CMake and a C++20 compiler. Use MSVC x64 for the dashboard and xone-era.', 'CMake e compilador C++20. Use MSVC x64 para a dashboard e o xone-era.'),
      both('Extracted title packages (each with its AppxManifest.xml) and files that you lawfully possess and are authorized to analyze.', 'Pacotes de títulos extraídos (cada um com seu AppxManifest.xml) e arquivos que você possui legalmente e tem autorização para analisar.'),
    ],
    steps: [
      {
        title: both('Build and test', 'Compile e teste'),
        body: both('From the repository root. With a Windows multi-config generator the executable is usually build\\Release\\xone-native.exe. xone-era must be built next to xone-native (MSVC x64).', 'Na raiz do repositório. Com um gerador multi-config do Windows, o executável normalmente fica em build\\Release\\xone-native.exe. O xone-era precisa ser compilado ao lado do xone-native (MSVC x64).'),
        code: [
          {
            label: 'shell',
            text: 'git clone https://github.com/fabegalo/xone-native.git\ncd xone-native\ncmake -S . -B build -DCMAKE_BUILD_TYPE=Release\ncmake --build build --config Release\nctest --test-dir build -C Release --output-on-failure',
          },
        ],
      },
      {
        title: both('Open the local dashboard', 'Abra a dashboard local'),
        body: both('Run xone-native with no arguments or use xone-native dashboard. Create a profile in the local recreation. The original SystemOS is unavailable.', 'Execute xone-native sem argumentos ou use xone-native dashboard. Crie um perfil na recriação local. O SystemOS original ainda está indisponível.'),
        code: [{ label: 'Windows', text: 'build\\Release\\xone-native.exe' }],
      },
      {
        title: both('Import a title folder', 'Importe uma pasta de títulos'),
        body: both('In My games & apps → Import folder, select the extracted packages. The launcher checks each manifest and SHA-256 hash. xone-era launches each title or reports the runtime error.', 'Em Meus jogos e apps → Importar pasta, selecione os pacotes extraídos. O aplicativo verifica o manifesto e o SHA-256. O xone-era inicia cada título ou informa o erro de execução.'),
      },
      {
        title: both('Inspect files (optional)', 'Inspecione arquivos (opcional)'),
        body: both('The read-only inspector reports XVD and PE32+ metadata. It never copies, unpacks, decrypts, modifies or executes the input.', 'O inspetor somente leitura informa metadados de XVD e PE32+. Ele nunca copia, descompacta, descriptografa, modifica ou executa a entrada.'),
        code: [{ label: 'shell', text: './build/xone-native inspect /path/to/system.xvd --json\n./build/xone-native inspect /path/to/component.exe' }],
      },
    ],
    extra: {
      title: both('Keyboard controls', 'Controles no teclado'),
      rows: [
        { key: '← ↑ → ↓', value: both('Navigate', 'Navegar') },
        { key: 'Enter', value: both('A', 'A') },
        { key: 'Esc', value: both('B', 'B') },
        { key: 'Del', value: both('X', 'X') },
        { key: 'F2', value: both('Menu', 'Menu') },
        { key: 'Home', value: both('Guide (Ctrl+Home while a title has focus)', 'Guide (Ctrl+Home com um título em foco)') },
        { key: 'PageUp / PageDown', value: both('Bumpers', 'Bumpers') },
        { key: '[ / ]', value: both('LT / RT (RT jumps to Pins)', 'LT / RT (RT vai para Pins)') },
      ],
    },
    expect: [
      both('The source archive is not a playable application.', 'O arquivo de código-fonte não é um aplicativo pronto para jogar.'),
      both('Commercial gameplay is not certified, and the original SystemOS dashboard has not been executed.', 'O gameplay comercial não é certificado, e a dashboard original do SystemOS não foi executada.'),
      both('Profiles, settings, the library and title saves live in %LOCALAPPDATA%\\xone-native (override with XONE_NATIVE_HOME).', 'Perfis, configurações, biblioteca e saves dos títulos ficam em %LOCALAPPDATA%\\xone-native (altere com XONE_NATIVE_HOME).'),
    ],
    docs: [
      { label: both('Try it (README)', 'Experimente (README)'), path: '#try-the-current-m0-inspector' },
      { label: both('Next task and evidence', 'Próxima tarefa e evidências'), path: 'blob/main/docs/NEXT-TASK.md' },
      { label: both('Project status', 'Status do projeto'), path: 'blob/main/STATUS.md' },
      { label: both('Contributing', 'Como contribuir'), path: 'blob/main/CONTRIBUTING.md' },
    ],
  },

  {
    slug: 'ps3-native',
    audience: 'users',
    platform: both('Windows x64 only (preview)', 'Somente Windows x64 (preview)'),
    requirements: [
      both('Windows 10 or 11 x64, a Direct3D 12 GPU and an audio output device.', 'Windows 10 ou 11 x64, uma GPU Direct3D 12 e uma saída de áudio.'),
      both('Microsoft C++ Build Tools 2022+ with “Desktop development with C++” and “C++ Clang tools for Windows”. The package includes Python, CMake and Ninja.', 'Microsoft C++ Build Tools 2022+ com “Desktop development with C++” e “C++ Clang tools for Windows”. O pacote inclui Python, CMake e Ninja.'),
      both('At least 20 GiB free for a preparation. The first one took 20 to 25 minutes per title on a 16-thread PC.', 'Pelo menos 20 GiB livres para uma preparação. A primeira levou de 20 a 25 minutos por título num PC de 16 threads.'),
      both('The official PS3UPDAT.PUP 4.93, your own game folder and the decrypted modules its profile lists, made by you from your own console. The project contains no keys and decrypts nothing.', 'O PS3UPDAT.PUP 4.93 oficial, a pasta do seu próprio jogo e os módulos descriptografados que o perfil dele lista, feitos por você a partir do seu console. O projeto não contém chaves e não descriptografa nada.'),
      both('An XInput controller over USB. The keyboard is not a controller in prepared games.', 'Um controle XInput por USB. Nos jogos preparados o teclado não funciona como controle.'),
    ],
    steps: [
      {
        title: both('Download and check the zip', 'Baixe e confira o zip'),
        body: both('The hash must match the value in the .sha256 file next to it.', 'O hash precisa bater com o valor do arquivo .sha256 ao lado dele.'),
        code: [{ label: 'PowerShell', text: '(Get-FileHash .\\ps3-native-0.1.0-preview.1-windows-x64.zip -Algorithm SHA256).Hash' }],
      },
      {
        title: both('Extract it and run ps3-native.exe', 'Extraia e rode o ps3-native.exe'),
        body: both('Use a short path, for example C:\\Games\\ps3-native. The binaries are not signed, so SmartScreen may ask you to confirm (More info → Run anyway). Your data lives in %LOCALAPPDATA%\\ps3-native.', 'Use um caminho curto, por exemplo C:\\Games\\ps3-native. Os binários não são assinados, então o SmartScreen pode pedir confirmação (Mais informações → Executar assim mesmo). Seus dados ficam em %LOCALAPPDATA%\\ps3-native.'),
      },
      {
        title: both('Add the firmware and the game', 'Adicione o firmware e o jogo'),
        body: both('Add PS3UPDAT.PUP under Firmware, then import the game folder. Preparation requires a verified title profile.', 'Adicione PS3UPDAT.PUP em Firmware e importe a pasta do jogo. A preparação exige um perfil verificado do título.'),
      },
      {
        title: both('Choose the modules folder and Prepare', 'Escolha a pasta de módulos e Prepare'),
        body: both('Select the folder of decrypted modules in the game details. The launcher lists missing files and their hashes.', 'Nos detalhes do jogo, escolha a pasta dos módulos descriptografados. O aplicativo lista os arquivos ausentes e seus hashes.'),
      },
      {
        title: both('Set Controls, connect the pad and Play', 'Ajuste Controls, conecte o controle e Play'),
        body: both('The first session waits for you to set vibration and the magnetometer under Controls.', 'A primeira sessão aguarda a configuração da vibração e do magnetômetro em Controls.'),
      },
    ],
    expect: [
      both('Two title revisions have profiles: Angry Birds Trilogy and God of War I. Angry Birds clears levels; God of War reaches first-level combat at about 3 FPS with this package.', 'Duas revisões de título têm perfil: Angry Birds Trilogy e God of War I. Angry Birds conclui fases; God of War chega ao combate da primeira fase a cerca de 3 FPS com este pacote.'),
      both('Saves can be exported and imported, and trophies are recorded offline.', 'Saves podem ser exportados e importados, e os troféus são registrados offline.'),
      both('This is a preview pre-release: expect missing features, failures and low performance.', 'É uma pré-release de preview: espere recursos faltando, falhas e desempenho baixo.'),
    ],
    docs: [
      { label: both('Download and install (README)', 'Download e instalação (README)'), path: '#download-and-install' },
      { label: both('Known limitations', 'Limitações conhecidas'), path: '#known-limitations' },
      { label: both('Troubleshooting', 'Solução de problemas'), path: '#troubleshooting' },
    ],
  },
  {
    slug: 'megadrive-native',
    audience: 'users',
    platform: both('Windows x64 (ARM64 package not validated)', 'Windows x64 (pacote ARM64 não validado)'),
    requirements: [
      both('Windows 10 or 11 x64 and an audio output device.', 'Windows 10 ou 11 x64 e uma saída de áudio.'),
      both('Microsoft C++ Build Tools 2022+ with “Desktop development with C++” and “C++ Clang tools for Windows”. The package includes Python, CMake and Ninja.', 'Microsoft C++ Build Tools 2022+ com “Desktop development with C++” e “C++ Clang tools for Windows”. O pacote inclui Python, CMake e Ninja.'),
      both('Your own cartridges (.md, .gen, .bin, .32x) or CD images (.cue with BINARY tracks). Mega Drive cartridges need no BIOS; Mega-CD and 32X need your own BIOS files.', 'Seus próprios cartuchos (.md, .gen, .bin, .32x) ou imagens de CD (.cue com faixas BINARY). Cartuchos de Mega Drive não precisam de BIOS; Mega-CD e 32X precisam dos seus próprios arquivos de BIOS.'),
    ],
    steps: [
      {
        title: both('Download and check the zip', 'Baixe e confira o zip'),
        body: both('The hash must match the sha256 digest shown next to the file on the release page.', 'O hash precisa bater com o digest sha256 mostrado ao lado do arquivo na página da release.'),
        code: [{ label: 'PowerShell', text: '(Get-FileHash .\\megadrive-native-0.1.0-alpha.2-windows-x64.zip -Algorithm SHA256).Hash' }],
      },
      {
        title: both('Extract it and run megadrive-native.exe', 'Extraia e rode o megadrive-native.exe'),
        body: both('Use a short path, for example C:\\Games\\megadrive-native. SmartScreen may ask you to confirm because the binaries are not signed.', 'Use um caminho curto, por exemplo C:\\Games\\megadrive-native. O SmartScreen pode pedir confirmação porque os binários não são assinados.'),
      },
      {
        title: both('BIOS, only for Mega-CD and 32X', 'BIOS, só para Mega-CD e 32X'),
        body: both('Mega-CD wants an unmodified 128 KiB Model 1 BIOS (USA 1.10, Japan 1.00p or Europe 1.00). 32X wants the 68000 vector ROM and both SH-2 boot ROMs in one folder.', 'O Mega-CD pede uma BIOS Model 1 de 128 KiB sem modificação (USA 1.10, Japan 1.00p ou Europe 1.00). O 32X pede a ROM de vetores do 68000 e as duas ROMs de boot do SH-2 numa mesma pasta.'),
      },
      {
        title: both('Library → Prepare → Play', 'Library → Prepare → Play'),
        body: both('Add or drag in files, then choose Prepare. Compiling the shared hardware takes several minutes the first time. Closing the window saves progress.', 'Adicione ou arraste os arquivos e use Prepare. A compilação do hardware compartilhado leva vários minutos na primeira vez. Fechar a janela grava o progresso.'),
      },
    ],
    expect: [
      both('Validated with this package: Golden Axe on Mega Drive, the Sega CD USA 1.10 BIOS and Sonic CD’s first stage, and Mortal Kombat II on 32X (35–55 fps). Other games are not certified.', 'Validados com este pacote: Golden Axe no Mega Drive, a BIOS Sega CD USA 1.10 e a primeira fase de Sonic CD, e Mortal Kombat II no 32X (35–55 fps). Outros jogos não são certificados.'),
      both('Data lives in %LOCALAPPDATA%\\megadrive-native, never in the package folder.', 'Os dados ficam em %LOCALAPPDATA%\\megadrive-native, nunca na pasta do pacote.'),
    ],
    docs: [
      { label: both('Download and install (README)', 'Download e instalação (README)'), path: '#download-and-install' },
      { label: both('Compatibility by system', 'Compatibilidade por sistema'), path: '#compatibility-by-system' },
      { label: both('Build from source', 'Compilar a partir do código'), path: '#build-from-source' },
    ],
  },
  {
    slug: 'snes-native',
    audience: 'users',
    platform: both('Windows x64 · Linux · macOS', 'Windows x64 · Linux · macOS'),
    requirements: [
      both('Games were tested on Windows 10/11 x64. Linux (glibc 2.39+, X11 or XWayland) and macOS 12+ lack display, audio and controller tests.', 'Os jogos foram testados no Windows 10/11 x64. Linux (glibc 2.39+, X11 ou XWayland) e macOS 12+ ainda aguardam testes com tela, áudio e controle.'),
      both('A compiler to prepare games: on Windows the Microsoft C++ Build Tools with the Clang component; on Linux clang, cmake, ninja and python3; on macOS the Xcode Command Line Tools plus CMake, Ninja and Python.', 'Um compilador para preparar jogos: no Windows o Microsoft C++ Build Tools com o componente Clang; no Linux clang, cmake, ninja e python3; no macOS as Xcode Command Line Tools mais CMake, Ninja e Python.'),
      both('Your own .sfc/.smc cartridges and the 64-byte SPC700 IPL dumped from your own console.', 'Seus próprios cartuchos .sfc/.smc e a IPL do SPC700 de 64 bytes extraída do seu próprio console.'),
    ],
    steps: [
      {
        title: both('Download, check and extract', 'Baixe, confira e extraia'),
        body: both('Compare the hash with the sha256 digest on the release page, then extract to a folder you own.', 'Compare o hash com o digest sha256 da página da release e extraia numa pasta sua.'),
        code: [
          { label: 'Windows · PowerShell', text: '(Get-FileHash .\\snes-native-<version>-windows-x64.zip -Algorithm SHA256).Hash' },
          { label: 'Linux', text: 'sha256sum snes-native-<version>-linux-x64.tar.gz\ntar -xzf snes-native-<version>-linux-x64.tar.gz' },
          { label: 'macOS', text: 'shasum -a 256 snes-native-<version>-macos-arm64.zip\nxattr -dr com.apple.quarantine <extracted folder>' },
        ],
      },
      {
        title: both('Start the launcher', 'Abra o launcher'),
        body: both('snes-native.exe on Windows, ./snes-native on Linux, snes-native.app on macOS. Settings → Preparation tools shows what is missing.', 'snes-native.exe no Windows, ./snes-native no Linux, snes-native.app no macOS. Settings → Preparation tools mostra o que está faltando.'),
      },
      {
        title: both('Firmware → Library → Prepare → Play', 'Firmware → Library → Prepare → Play'),
        body: both('Add the IPL under Firmware and the cartridges under Library. After Prepare and Play, press Escape or close the window to end the session and save.', 'Adicione o IPL em Firmware e os cartuchos em Library. Use Prepare e Play. Para encerrar e salvar, pressione Esc ou feche a janela.'),
      },
    ],
    expect: [
      both('On Windows x64, Super Mario World, both Donkey Kong Country games, Yoshi’s Island and A Link to the Past reached gameplay; the maintainer reported good picture, sound and controls in the first two. No game is certified complete.', 'No Windows x64, Super Mario World, os dois Donkey Kong Country, Yoshi’s Island e A Link to the Past chegaram ao gameplay; o mantenedor relatou boa imagem, som e controles nos dois primeiros. Nenhum jogo é certificado como completo.'),
      both('Super FX runs Yoshi’s Island, with little speed margin on a busy CPU. SA-1 and DSP-1 games, PAL cartridges and Super Game Boy are not validated.', 'O Super FX roda o Yoshi’s Island, com pouca folga de velocidade se a CPU estiver ocupada. Jogos de SA-1 e DSP-1, cartuchos PAL e o Super Game Boy não estão validados.'),
      both('Battery saves are written about every two seconds, so a crash or a killed window keeps what the game had saved.', 'Os saves de bateria são gravados a cada dois segundos, mais ou menos, então um travamento ou uma janela fechada à força mantém o que o jogo já tinha salvo.'),
    ],
    docs: [
      { label: both('Download and install (README)', 'Download e instalação (README)'), path: '#download-and-install' },
      { label: both('Proven compatibility', 'Compatibilidade comprovada'), path: '#proven-compatibility' },
      { label: both('Evidence', 'Evidências'), path: 'blob/main/docs/evidence.md' },
    ],
  },
  {
    slug: 'psp-native',
    audience: 'users',
    platform: both('Windows x64 (packages also exist for Windows ARM64, Linux and macOS)', 'Windows x64 (também há pacotes para Windows ARM64, Linux e macOS)'),
    requirements: [
      both('Gameplay has only been reached on Windows x64, in development builds. The code of the published version was tried with one game, God of War: Ghost of Sparta; the other systems have only automated tests or an opening movie.', 'O gameplay só foi alcançado no Windows x64, em builds de desenvolvimento. O código da versão publicada foi testado com um jogo, God of War: Ghost of Sparta; os outros sistemas só têm testes automatizados ou um vídeo de abertura.'),
      both('A CPU with four or more cores, and Windows 10 or 11, a desktop Linux with glibc 2.39 or later (Ubuntu 24.04, Debian 13) or macOS 12 or later.', 'Uma CPU com quatro núcleos ou mais, e Windows 10 ou 11, um Linux de desktop com glibc 2.39 ou mais novo (Ubuntu 24.04, Debian 13) ou macOS 12 ou mais novo.'),
      both('Internet access to install the tools, and about 1.5 GB for each prepared game.', 'Internet para instalar as ferramentas e cerca de 1,5 GB para cada jogo preparado.'),
      both('Your own UMD ISO, PBP, ELF or PRX. CSO images are not supported. For the original menu, also the official PSP-1000/2000/3000 6.61 update (EBOOT.PBP).', 'Seu próprio ISO de UMD, PBP, ELF ou PRX. Imagens CSO não são aceitas. Para o menu original, também a atualização oficial 6.61 do PSP-1000/2000/3000 (EBOOT.PBP).'),
    ],
    steps: [
      {
        title: both('Download and open the launcher', 'Baixe e abra o launcher'),
        body: both('Get the package for your system from Releases, extract it anywhere and open psp-native. The macOS app is not notarized, so run the command below on the extracted folder before opening it the first time.', 'Baixe em Releases o pacote do seu sistema, extraia onde quiser e abra o psp-native. O app de macOS não é notarizado, então rode o comando abaixo na pasta extraída antes de abrir pela primeira vez.'),
        code: [{ label: 'macOS', text: 'xattr -dr com.apple.quarantine <extracted-folder>' }],
      },
      {
        title: both('Install the tools', 'Instale as ferramentas'),
        body: both('Choose Install tools when the home screen offers it. Windows downloads LLVM (about 900 MB) and opens Microsoft’s C++ Build Tools installer if they are missing. Linux downloads a private compiler (about 90 MB) into your user folder. macOS opens Apple’s Command Line Tools installer if they are missing.', 'Escolha Instalar ferramentas quando a tela inicial oferecer. O Windows baixa o LLVM (cerca de 900 MB) e abre o instalador do C++ Build Tools da Microsoft se ele faltar. O Linux baixa um compilador privado (cerca de 90 MB) para a sua pasta de usuário. O macOS abre o instalador do Command Line Tools da Apple se ele faltar.'),
      },
      {
        title: both('Add the PSP system', 'Adicione o sistema do PSP'),
        body: both('In Console, select the official 6.61 update file. The first start installs the PSP system from it.', 'Em Console, selecione o arquivo oficial de atualização 6.61. O primeiro início instala o sistema do PSP a partir dele.'),
      },
      {
        title: both('Import and prepare a game', 'Importe e prepare um jogo'),
        body: both('Open Library, import your file and choose Prepare. New preparations use Diagnostic mode, which builds faster and runs slower. Select Release before preparing for more speed.', 'Abra Biblioteca, importe seu arquivo e escolha Preparar. As preparações novas usam o modo Diagnostic, que compila mais rápido e roda mais devagar. Selecione Release antes de preparar para ter mais velocidade.'),
      },
      {
        title: both('Start the PSP', 'Inicie o PSP'),
        body: both('In Library, use Insert disc. Then select Start PSP and choose Game → UMD in the original menu.', 'Na Biblioteca, use Inserir disco. Depois selecione Iniciar PSP e escolha Jogo → UMD no menu original.'),
      },
    ],
    expect: [
      both('LEGO Batman, GTA: Vice City Stories and Chains of Olympus have reached gameplay on the PSP-1000 profile. No game has been played to its end.', 'LEGO Batman, GTA: Vice City Stories e Chains of Olympus chegaram ao gameplay no perfil PSP-1000. Nenhum jogo foi jogado até o fim.'),
      both('Saving through the original dialog needs a separate local tool on Windows, and is not available on Linux and macOS yet.', 'Salvar pela caixa de diálogo original exige uma ferramenta local separada no Windows, e ainda não está disponível no Linux e no macOS.'),
    ],
    extra: {
      title: both('Default keyboard', 'Teclado padrão'),
      rows: [
        { key: '← ↑ ↓ →', value: both('D-pad', 'Direcional') },
        { key: 'I / K / J / L', value: both('Analog stick', 'Analógico') },
        { key: 'Z / X / A / S', value: both('Cross / Circle / Square / Triangle', 'X / Círculo / Quadrado / Triângulo') },
        { key: 'Q / W', value: both('L / R', 'L / R') },
        { key: 'Enter / Shift', value: both('START / SELECT', 'START / SELECT') },
        { key: 'Esc', value: both('HOME', 'HOME') },
      ],
    },
    docs: [
      { label: both('Install (README)', 'Instalação (README)'), path: '#install' },
      { label: both('Build from source (README)', 'Compilar a partir do código (README)'), path: '#build-from-source' },
      { label: both('Testing', 'Testes'), path: 'blob/main/docs/testing.md' },
    ],
  },
  {
    slug: 'psvita-native',
    audience: 'developers',
    platform: both('Windows x64 · homebrew only', 'Windows x64 · apenas homebrew'),
    requirements: [
      both('C++20, CMake 3.24+, Ninja, Python 3.11+ and clang-cl on PATH.', 'C++20, CMake 3.24+, Ninja, Python 3.11+ e clang-cl no PATH.'),
      both('A VitaSDK homebrew .self to try. Commercial games and package installation are not implemented.', 'Um homebrew .self feito com o VitaSDK para testar. Jogos comerciais e instalação de pacotes não estão implementados.'),
    ],
    steps: [
      {
        title: both('Build and test', 'Compile e teste'),
        body: both('The preparation script expects this single-configuration layout.', 'O script de preparação espera este layout de configuração única.'),
        code: [
          {
            label: 'PowerShell',
            text: 'cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_C_COMPILER=clang-cl -DCMAKE_CXX_COMPILER=clang-cl\ncmake --build build --parallel 3\nctest --test-dir build --output-on-failure',
          },
        ],
      },
      {
        title: both('Import, prepare and run a homebrew', 'Importe, prepare e rode um homebrew'),
        body: both('run checks an existing preparation and never prepares missing code.', 'O run verifica uma preparação existente e nunca prepara código que falta.'),
        code: [{ label: 'shell', text: 'python scripts/psvn.py import content/homebrew/example.self\npython scripts/psvn.py prepare content/homebrew/example.self\npython scripts/psvn.py run content/homebrew/example.self --seconds 10' }],
      },
    ],
    expect: [
      both('VitaSDK samples run with video, audio and input. GXM draws a triangle with the original shaders. A separate SceShell 3.74 test reaches the startup logo. LiveArea remains unverified.', 'Os exemplos do VitaSDK rodam com vídeo, áudio e controle. O GXM desenha um triângulo com os shaders originais. Em teste separado, o SceShell 3.74 exibe o logotipo inicial. A LiveArea ainda não foi validada.'),
      both('Controls while the window is focused: arrows, Z/X/C/V, Enter, Space and Q/E.', 'Controles com a janela em foco: setas, Z/X/C/V, Enter, Espaço e Q/E.'),
    ],
    docs: [
      { label: both('Build and run (README)', 'Compilar e rodar (README)'), path: '#build-and-run' },
      { label: both('Status and blockers', 'Status e bloqueios'), path: 'blob/main/docs/compatibility.md' },
      { label: both('Testing', 'Testes'), path: 'blob/main/docs/testing.md' },
    ],
  },
  {
    slug: 'n64-native',
    audience: 'developers',
    platform: both('Game window on Windows x64 only · CLI builds in CI on Linux and macOS', 'Janela de jogo só no Windows x64 · CLI compilada na CI para Linux e macOS'),
    requirements: [
      both('A full Git checkout, CMake 3.25+, Ninja, Python 3.9+ and a C++20 compiler. On Windows, the Visual Studio C++ Build Tools and the Windows SDK; on Linux or macOS, a recent GCC or Clang.', 'Um clone com o histórico Git completo, CMake 3.25+, Ninja, Python 3.9+ e um compilador C++20. No Windows, o Visual Studio C++ Build Tools e o Windows SDK; no Linux ou macOS, um GCC ou Clang recente.'),
      both('A Nintendo 64 cartridge image (.z64, .v64 or .n64) that you are authorized to use. Nothing is bundled.', 'Uma imagem de cartucho de Nintendo 64 (.z64, .v64 ou .n64) que você tem autorização para usar. Nada vem junto.'),
      both('For the game window: the glslc from Vulkan SDK 1.4.363.0, a Vulkan GPU with host memory import, and the 1,984-byte PIF IMEM dumped from your own NTSC console (MPAL is accepted but untested).', 'Para a janela do jogo: o glslc do Vulkan SDK 1.4.363.0, uma GPU Vulkan com importação de memória do host e os 1.984 bytes da PIF IMEM extraídos do seu próprio console NTSC (MPAL é aceito, mas não foi testado).'),
    ],
    steps: [
      {
        title: both('Build and test', 'Compile e teste'),
        body: both('On Windows, run these from PowerShell at the repository root.', 'No Windows, rode estes comandos no PowerShell a partir da raiz do repositório.'),
        code: [
          { label: 'Windows · PowerShell', text: '.\\scripts\\devshell.cmd cmake --preset release\n.\\scripts\\devshell.cmd cmake --build --preset release\nctest --preset release\n.\\.local\\build\\release\\n64-native.exe --version' },
          { label: 'Linux / macOS', text: 'cmake --preset release\ncmake --build --preset release\nctest --preset release\n./.local/build/release/n64-native --version' },
        ],
      },
      {
        title: both('Inspect and catalog a cartridge', 'Inspecione e catalogue um cartucho'),
        body: both('inspect prints the header and two SHA-256 digests as JSON. import records the absolute path without copying the ROM. Keep that folder private.', 'inspect exibe o cabeçalho e dois hashes SHA-256 em JSON. import registra o caminho absoluto sem copiar a ROM. Mantenha essa pasta privada.'),
        code: [{ label: 'shell', text: 'n64-native inspect game.z64\nn64-native import game.z64 .local/catalog\nn64-native list .local/catalog' }],
      },
      {
        title: both('Set up the compiler, graphics and window (Windows x64)', 'Prepare o compilador, os gráficos e a janela (Windows x64)'),
        body: both('The scripts download, verify and build pinned versions of N64Recomp, paraLLEl-RDP and SDL in order. The tests cover the project’s homebrew and Vulkan.', 'Os scripts baixam, verificam e compilam as versões fixadas de N64Recomp, paraLLEl-RDP e SDL nessa ordem. Os testes cobrem o homebrew do projeto e o Vulkan.'),
        code: [{ label: 'Windows · PowerShell', text: '.\\scripts\\devshell.cmd python scripts/bootstrap_aot.py\n.\\scripts\\devshell.cmd python scripts/bootstrap_gpu.py\n.\\scripts\\devshell.cmd python scripts/bootstrap_session.py\n.\\scripts\\devshell.cmd python tests/native_aot.py\n.\\scripts\\devshell.cmd python tests/native_aot.py --original-gpu' }],
      },
      {
        title: both('Run a cartridge in a window', 'Rode um cartucho numa janela'),
        body: both('--passes lets the first runs stop on new code, compile it and start over; a cold run can take several minutes. Keyboard: arrows for the stick, Z/X for A/B, Space for Z, Enter for Start, Q/E for L/R, WASD for the D-pad, IJKL for the C buttons. Standard SDL gamepads work too. Closing the window keeps completed saves.', 'O --passes deixa as primeiras execuções pararem em código novo, compilarem e recomeçarem; uma execução a frio pode levar vários minutos. Teclado: setas para o analógico, Z/X para A/B, Espaço para Z, Enter para Start, Q/E para L/R, WASD para o direcional, IJKL para os botões C. Controles SDL padrão também funcionam. Fechar a janela preserva os saves concluídos.'),
        code: [{ label: 'Windows · PowerShell', text: '.\\scripts\\devshell.cmd python scripts/aot.py run game.z64 --ipl3 --pif "path\\to\\pif.bin" --original-gpu --passes 48\n.\\scripts\\devshell.cmd python scripts/aot.py run game.z64 --ipl3 --pif "path\\to\\pif.bin" --original-gpu --play' }],
      },
    ],
    expect: [
      both('Ocarina of Time (CZLE revision 2) has been taken through boot, title, file selection and an in-game save restored in a new process; Star Fox 64, Super Mario 64 and Turok 3 reach their first screens or levels with scripted input. Windowed speed varies widely with host load, and gameplay with a physical controller is not verified. Other cartridges may stop at an explicit boundary (exit 3).', 'O Ocarina of Time (CZLE revisão 2) foi levado pelo boot, título, seleção de arquivo e um save feito no jogo restaurado num novo processo; Star Fox 64, Super Mario 64 e Turok 3 chegam às primeiras telas ou fases com entrada roteirizada. A velocidade em janela varia muito com a carga do host, e o gameplay com controle físico não está verificado. Outros cartuchos podem parar num limite explícito (saída 3).'),
      both('Keep .local/aot/ and .local/saves/ private: they hold translated code, observed microcode and your saves. Only run files you trust.', 'Mantenha .local/aot/ e .local/saves/ privadas: elas guardam código traduzido, microcódigo observado e seus saves. Só rode arquivos confiáveis.'),
    ],
    docs: [
      { label: both('Build from source (README)', 'Compilar a partir do código (README)'), path: '#build-from-source' },
      { label: both('Project status', 'Status do projeto'), path: 'blob/main/STATUS.md' },
      { label: both('Architecture', 'Arquitetura'), path: 'blob/main/docs/architecture.md' },
    ],
  },
  {
    slug: 'ps1-native',
    audience: 'developers',
    platform: both('Windows x64 · original menu only, discs do not boot yet', 'Windows x64 · só o menu original, discos ainda não iniciam'),
    requirements: [
      both('Python 3.10+, CMake 3.25, Ninja and LLVM 23.1.7. On Windows, also the Visual Studio C++ Build Tools.', 'Python 3.10+, CMake 3.25, Ninja e LLVM 23.1.7. No Windows, também o Visual Studio C++ Build Tools.'),
      both('A 512 KiB firmware image from your own console. Nothing is bundled.', 'Uma imagem de firmware de 512 KiB do seu próprio console. Nada vem junto.'),
    ],
    steps: [
      {
        title: both('Get the compiler', 'Obtenha o compilador'),
        body: both('On Windows, this script downloads LLVM 23.1.7 (900 MB) into .local/toolchains/llvm-23.1.7/bin. Put clang++ on PATH, or set PS1_NATIVE_CLANG to it.', 'No Windows, este script baixa o LLVM 23.1.7 (900 MB) para .local/toolchains/llvm-23.1.7/bin. Coloque o clang++ no PATH ou aponte PS1_NATIVE_CLANG para ele.'),
        code: [{ label: 'Windows', text: 'python scripts/toolchain.py' }],
      },
      {
        title: both('Add your firmware and build', 'Coloque seu firmware e compile'),
        body: both('Copy the firmware image into bios/, then build the programs once.', 'Copie a imagem do firmware para bios/ e compile os programas uma vez.'),
        code: [{ label: 'shell', text: 'cmake -S . -B build -G Ninja -DCMAKE_CXX_COMPILER=clang++\ncmake --build build' }],
      },
      {
        title: both('Start the original menu', 'Inicie o menu original'),
        body: both('The first start translates the firmware, which takes about a minute. Later starts are immediate. If a screen was not prepared, the session stops, prepares it and asks you to start again.', 'O primeiro início traduz o firmware, o que leva cerca de um minuto. Os seguintes são imediatos. Se uma tela não foi preparada, a sessão para, prepara o código e pede que você inicie de novo.'),
        code: [{ label: 'shell', text: 'python scripts/play.py bios/your-firmware.bin' }],
      },
      {
        title: both('Inspect a disc (optional)', 'Inspecione um disco (opcional)'),
        body: both('Keep each CUE sheet and its BIN tracks together in one folder under games/. scan updates .local/catalog.json; inspect reads one image and writes no catalog.', 'Mantenha cada arquivo CUE e suas faixas BIN juntos numa pasta dentro de games/. O scan atualiza .local/catalog.json; o inspect lê uma imagem e não grava catálogo.'),
        code: [{ label: 'shell', text: 'python scripts/ps1.py scan\npython scripts/ps1.py inspect "games/Disc/Disc.cue"' }],
      },
    ],
    expect: [
      both('The original boot logo and main menu, with the Memory Card screen and CD Player. Games do not start.', 'O logo de inicialização e o menu principal originais, com a tela de Memory Card e o CD Player. Jogos não iniciam.'),
      both('Memory cards are kept in .local/cards. Gamepads work too.', 'Os memory cards ficam em .local/cards. Gamepads também funcionam.'),
    ],
    extra: {
      title: both('Keyboard', 'Teclado'),
      rows: [
        { key: '← ↑ ↓ →', value: both('Directions', 'Direcionais') },
        { key: 'Z / X / A / S', value: both('Cross / Circle / Square / Triangle', 'X / Círculo / Quadrado / Triângulo') },
        { key: 'Q / W / 1 / 2', value: both('L1 / R1 / L2 / R2', 'L1 / R1 / L2 / R2') },
        { key: 'Enter / Backspace', value: both('Start / Select', 'Start / Select') },
        { key: 'F11 / Esc', value: both('Fullscreen / quit', 'Tela cheia / sair') },
      ],
    },
    docs: [
      { label: both('Run the original menu (README)', 'Rodar o menu original (README)'), path: '#run-the-original-menu' },
      { label: both('Evidence and next test', 'Evidências e próximo teste'), path: 'blob/main/STATUS.md' },
      { label: both('Architecture', 'Arquitetura'), path: 'blob/main/docs/architecture.md' },
    ],
  },
];
