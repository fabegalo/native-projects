/**
 * Getting-started tutorials. Every step and command comes from the project's
 * own README and guides on `main` (reviewed 15 Dec 2026). Do not add steps, platforms or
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
      both('A Windows x64 PC — the only platform with end-to-end evidence today. Other packages build and pass checks, but no dashboard or game flow has been demonstrated on them.', 'Um PC com Windows x64 — a única plataforma com evidência ponta a ponta hoje. Os outros pacotes compilam e passam nas verificações, mas nenhum fluxo de dashboard ou jogo foi demonstrado neles.'),
      both('A GPU with Direct3D 12. Xenos on D3D12 is the main configuration; the Native renderer is experimental.', 'Uma GPU com Direct3D 12. O Xenos em D3D12 é a configuração principal; o renderizador Native é experimental.'),
      both('The Dashboard 17559 system update from Microsoft (step 4), two font files from your own console, and games you legally own and are authorized to use. The package contains no Xbox content.', 'A atualização de sistema da Dashboard 17559, da Microsoft (passo 4), dois arquivos de fonte do seu próprio console e jogos que você possui legalmente e tem autorização para usar. O pacote não contém nenhum conteúdo do Xbox.'),
      both('An internet connection for the first preparation: pinned build tools are downloaded with your consent and the code is compiled on your machine.', 'Conexão com a internet na primeira preparação: as ferramentas de build fixadas são baixadas com o seu consentimento e o código é compilado na sua máquina.'),
      both('Some Microsoft C++ build components may need their official installer, which the app offers when they are missing.', 'Alguns componentes de build C++ da Microsoft podem exigir o instalador oficial, que o app oferece quando estão ausentes.'),
    ],
    steps: [
      {
        title: both('Download the release for your system', 'Baixe a release do seu sistema'),
        body: both('Open the latest release and download the archive for your system. Use the release assets, not GitHub’s “Source code” archive.', 'Abra a release mais recente e baixe o arquivo do seu sistema. Use os assets da release, não o arquivo “Source code” do GitHub.'),
      },
      {
        title: both('Check the download (recommended)', 'Confira o download (recomendado)'),
        body: both('Compare the SHA-256 of the archive with the digest GitHub shows for that asset on the release page.', 'Compare o SHA-256 do arquivo com o digest que o GitHub mostra para esse asset na página da release.'),
        code: [
          { label: 'Windows · PowerShell', text: 'Get-FileHash .\\x360-native-<version>-windows-x64.zip -Algorithm SHA256' },
          { label: 'Linux / macOS', text: 'shasum -a 256 x360-native-<version>-<platform>.<ext>' },
        ],
      },
      {
        title: both('Extract and start the launcher', 'Extraia e abra o launcher'),
        body: both('Extract the whole archive into an empty folder and start the launcher. Keep the data/ folder next to it: it holds your library, preparations and settings. On macOS start it from Terminal; the package is not notarized.', 'Extraia o arquivo inteiro em uma pasta vazia e abra o launcher. Mantenha a pasta data/ ao lado dele: ela guarda sua biblioteca, preparações e configurações. No macOS, abra pelo Terminal; o pacote não é notarizado.'),
        code: [
          { label: 'Windows', text: 'x360-native.exe' },
          { label: 'Linux (X11 / Wayland) · macOS', text: './x360-native' },
        ],
      },
      {
        title: both('Get the Dashboard 17559 files', 'Consiga os arquivos da Dashboard 17559'),
        body: both('The dashboard comes from two places. The system update is Microsoft’s own Xbox 360 update for USB drives (17559, November 2019), still offered on Xbox Support: download it there and keep the ZIP as it is. Two base fonts, XenonJKLatin.xtt and XenonCLatin.xtt, live in the console’s flash and are not part of the update, so copy them from your own console.', 'A dashboard vem de dois lugares. A atualização de sistema é a própria atualização de Xbox 360 para pendrive da Microsoft (17559, novembro de 2019), ainda oferecida no Suporte Xbox: baixe por lá e mantenha o ZIP como está. Duas fontes base, XenonJKLatin.xtt e XenonCLatin.xtt, ficam na flash do console e não fazem parte da atualização; copie-as do seu próprio console.'),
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
        note: both('These links go to Microsoft. This site does not host or mirror any Xbox file. Do not use copies from other sites: the app only accepts components whose SHA-256 matches the 17559 profile.', 'Esses links levam à Microsoft. Este site não hospeda nem espelha nenhum arquivo do Xbox. Não use cópias de outros sites: o app só aceita componentes cujo SHA-256 bate com o perfil 17559.'),
      },
      {
        title: both('Import the dashboard, then your games', 'Importe a dashboard e depois seus jogos'),
        body: both('Add the update ZIP exactly as downloaded (an extracted $SystemUpdate folder also works) and the two fonts. Then add your games: disc images, extracted discs or STFS packages. The app checks every file by SHA-256 and lists what is missing; preparation stays locked until the dashboard set is complete.', 'Adicione o ZIP da atualização do jeito que foi baixado (uma pasta $SystemUpdate extraída também serve) e as duas fontes. Depois adicione seus jogos: imagens de disco, discos extraídos ou pacotes STFS. O app confere cada arquivo por SHA-256 e lista o que falta; a preparação fica bloqueada até o conjunto da dashboard estar completo.'),
      },
      {
        title: both('Prepare', 'Prepare'),
        body: both('Prepare the dashboard first, then the games you want to try. Pinned tools are downloaded with your consent and the code is compiled on your PC. The first preparation can take several minutes per item; later ones reuse the tools.', 'Prepare primeiro a dashboard, depois os jogos que você quer testar. As ferramentas fixadas são baixadas com o seu consentimento e o código é compilado no seu PC. A primeira preparação pode levar vários minutos por item; as seguintes reaproveitam as ferramentas.'),
      },
      {
        title: both('Start the original dashboard', 'Inicie a dashboard original'),
        body: both('Start the Xbox 360 from the launcher. The original 17559 dashboard boots with its intro; open My Games and launch a prepared game. Xbox Home in the Guide brings you back to the dashboard. The launcher only manages your files; it never replaces the dashboard.', 'Inicie o Xbox 360 pelo launcher. A dashboard 17559 original sobe com a intro; abra Meus Jogos e inicie um jogo preparado. O Início do Xbox, no Guide, traz você de volta à dashboard. O launcher só gerencia seus arquivos; ele nunca substitui a dashboard.'),
      },
    ],
    expect: [
      both('Reached so far: the original Dashboard 17559 with My Games, profiles and the Guide; Castle Crashers, Forza Horizon, Minecraft, Forza Horizon 2 and Motocross Madness get to menus or gameplay. No game is certified as Playable.', 'Alcançado até agora: a Dashboard 17559 original com Meus Jogos, perfis e o Guide; Castle Crashers, Forza Horizon, Minecraft, Forza Horizon 2 e Motocross Madness chegam a menus ou gameplay. Nenhum jogo é certificado como jogável.'),
      both('Imported or prepared does not mean a game will run. Check the exact title and version in the compatibility matrix.', 'Importado ou preparado não significa que um jogo vai rodar. Confira o título e a versão exatos na matriz de compatibilidade.'),
      both('Updates: the launcher checks the public GitHub releases and offers newer stable versions, keeping profiles, saves and imported content. To update by hand, back up data/ and extract into a new folder. Prepared titles may need to be prepared again after an SDK or runtime change.', 'Atualizações: o launcher consulta as releases públicas do GitHub e oferece versões estáveis mais novas, mantendo perfis, saves e conteúdo importado. Para atualizar manualmente, faça backup de data/ e extraia em uma pasta nova. Títulos preparados podem precisar ser preparados de novo após mudanças no SDK ou no runtime.'),
      both('Storage and backups: the Storage page measures space by category and offers confirmed cleanup; Back up user data creates a SHA-256-verified copy of profiles, saves and content that Import backup can restore on another PC.', 'Armazenamento e backups: a página Storage mede o espaço por categoria e oferece limpeza com confirmação; Back up user data cria uma cópia verificada por SHA-256 de perfis, saves e conteúdo, que o Import backup restaura em outro PC.'),
      both('First use on a clean Windows install is not yet verified.', 'O primeiro uso em uma instalação limpa do Windows ainda não foi verificado.'),
      both('Deep folders with Unicode names work on Windows. A network share, or a file system without junctions, can import but not prepare titles.', 'Pastas profundas com nomes Unicode funcionam no Windows. Um compartilhamento de rede, ou um sistema de arquivos sem junctions, consegue importar, mas não preparar títulos.'),
    ],
    docs: [
      { label: both('Download section of the README', 'Seção de download do README'), path: '#download' },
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
      both('Windows x64 is where games were tested (Windows 11, RTX 4070). The other packages are built by CI and not validated on real hardware.', 'O Windows x64 é onde os jogos foram testados (Windows 11, RTX 4070). Os outros pacotes são gerados pela CI e não foram validados em hardware real.'),
      both('A GPU with a Vulkan driver, for Fidelity mode.', 'Uma GPU com driver Vulkan, para o modo Fidelity.'),
      both('Your own BIOS and disc images. None are included.', 'Sua própria BIOS e suas imagens de disco. Nada disso vem incluído.'),
      both('On Windows, the MSVC build tools and Windows SDK. The launcher checks for them and can start Microsoft’s installer.', 'No Windows, as ferramentas de build do MSVC e o Windows SDK. O launcher verifica e pode abrir o instalador da Microsoft.'),
    ],
    steps: [
      {
        title: both('Download and extract the package', 'Baixe e extraia o pacote'),
        body: both('Open the release and pick the archive for your system and CPU. Extract the whole package. On Windows you can check the files with the included verifier.', 'Abra a release e escolha o arquivo do seu sistema e CPU. Extraia o pacote inteiro. No Windows dá para conferir os arquivos com o verificador incluído.'),
        code: [{ label: 'Windows', text: 'tools\\python\\python.exe verify-package.py .' }],
      },
      {
        title: both('Start the launcher', 'Abra o launcher'),
        body: both('If build components are missing on Windows, choose Configure and continue: it downloads Microsoft’s official installer with MSVC and the Windows SDK selected. Preparation resumes only after the check passes.', 'Se faltarem componentes de build no Windows, escolha Configure and continue: ele baixa o instalador oficial da Microsoft com o MSVC e o Windows SDK selecionados. A preparação só continua depois que a verificação passa.'),
        code: [
          { label: 'Windows', text: 'ps2-native.exe' },
          { label: 'Linux', text: './ps2n --check-setup\n./ps2-native' },
          { label: 'macOS', text: 'ps2-native.app/Contents/MacOS/ps2n --check-setup' },
        ],
      },
      {
        title: both('Import a BIOS and a disc, then Play', 'Importe uma BIOS e um disco e aperte Play'),
        body: both('Select the console profile that matches your BIOS and use Play or the console actions. The first preparation compiles the original software and can take several minutes and several GiB.', 'Escolha o perfil de console que corresponde à sua BIOS e use Play ou as ações do console. A primeira preparação compila o software original e pode levar vários minutos e vários GiB.'),
      },
    ],
    expect: [
      both('God of War, Shadow of the Colossus and Super Bust-A-Move are in the verified set. Killzone runs below original speed and is outside it. Complete games and stable frame rates are not certified.', 'God of War, Shadow of the Colossus e Super Bust-A-Move estão no conjunto verificado. Killzone roda abaixo da velocidade original e fica fora dele. Jogos completos e taxas de quadros estáveis não são certificados.'),
      both('Data lives in %LOCALAPPDATA%/ps2-native on Windows. Memory cards and NVM are in its console/ folder: never delete it to clear a build cache.', 'Os dados ficam em %LOCALAPPDATA%/ps2-native no Windows. Memory cards e NVM ficam na pasta console/ dele: nunca a apague para limpar cache de build.'),
      both('A complete install on a clean Windows system has not been validated yet.', 'A instalação completa num Windows limpo ainda não foi validada.'),
    ],
    docs: [
      { label: both('Alpha notes (README)', 'Notas da alpha (README)'), path: '#native-alpha-010-alpha2' },
      { label: both('Launcher', 'Launcher'), path: 'blob/main/docs/LAUNCHER.md' },
      { label: both('Evidence and limitations', 'Evidências e limitações'), path: 'blob/main/docs/NEXT-TASK.md' },
      { label: both('Build from source (README)', 'Compilar a partir do código (README)'), path: '#build-and-test' },
    ],
  },
  {
    slug: 'xone-native',
    audience: 'developers',
    platform: both('Build from source · local dashboard on Windows x64', 'Compilação a partir do código · dashboard local no Windows x64'),
    requirements: [
      both('CMake and a C++20 compiler. The local dashboard and the xone-era runtime need Windows x64 with MSVC.', 'CMake e um compilador C++20. A dashboard local e o runtime xone-era exigem Windows x64 com MSVC.'),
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
        body: both('Run xone-native with no arguments (or xone-native dashboard) and create a local profile. This is the project’s locally recreated dashboard, not the original SystemOS.', 'Execute o xone-native sem argumentos (ou xone-native dashboard) e crie um perfil local. Esta é a dashboard recriada localmente pelo projeto, não o SystemOS original.'),
        code: [{ label: 'Windows', text: 'build\\Release\\xone-native.exe' }],
      },
      {
        title: both('Import a title folder', 'Importe uma pasta de títulos'),
        body: both('Go to My games & apps → Import folder and pick a folder with extracted title packages. Titles are identified by manifest and SHA-256 and start through xone-era; a title that cannot start shows the runtime’s real error.', 'Vá em Meus jogos e apps → Importar pasta e escolha uma pasta com pacotes de títulos extraídos. Os títulos são identificados por manifesto e SHA-256 e iniciam pelo xone-era; um título que não consegue iniciar mostra o erro real do runtime.'),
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
      both('There are no downloadable releases; do not present the source archive as a playable application.', 'Não há releases para download; não apresente o arquivo de código-fonte como um aplicativo jogável.'),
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
      both('Microsoft C++ Build Tools 2022 or newer with “Desktop development with C++” and “C++ Clang tools for Windows”, to prepare a title. Python, CMake and Ninja come with the package.', 'Microsoft C++ Build Tools 2022 ou mais novo com “Desktop development with C++” e “C++ Clang tools for Windows”, para preparar um título. Python, CMake e Ninja vêm no pacote.'),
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
        body: both('Add PS3UPDAT.PUP on the Firmware page, then Import the game folder. Only titles with a verified profile show as ready to prepare.', 'Adicione o PS3UPDAT.PUP na página Firmware e depois use Import na pasta do jogo. Só títulos com perfil verificado aparecem como prontos para preparar.'),
      },
      {
        title: both('Choose the modules folder and Prepare', 'Escolha a pasta de módulos e Prepare'),
        body: both('In the game’s details, pick the folder with your decrypted modules. If something is missing, the launcher lists file names and hashes.', 'Nos detalhes do jogo, escolha a pasta com seus módulos descriptografados. Se faltar algo, o launcher lista os nomes e hashes dos arquivos.'),
      },
      {
        title: both('Set Controls, connect the pad and Play', 'Ajuste Controls, conecte o controle e Play'),
        body: both('Choose vibration and the magnetometer on the Controls page first: the first session waits for that choice.', 'Escolha vibração e magnetômetro na página Controls antes: a primeira sessão espera essa escolha.'),
      },
    ],
    expect: [
      both('Two title revisions have profiles: Angry Birds Trilogy and God of War I. Angry Birds clears levels; God of War reaches first-level combat at about 3–4.5 FPS.', 'Duas revisões de título têm perfil: Angry Birds Trilogy e God of War I. Angry Birds conclui fases; God of War chega ao combate da primeira fase a cerca de 3–4,5 FPS.'),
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
      both('Microsoft C++ Build Tools 2022 or newer with “Desktop development with C++” and “C++ Clang tools for Windows”, to prepare games. Python, CMake and Ninja come with the package.', 'Microsoft C++ Build Tools 2022 ou mais novo com “Desktop development with C++” e “C++ Clang tools for Windows”, para preparar jogos. Python, CMake e Ninja vêm no pacote.'),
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
        body: both('Add files or drag them in, then Prepare. The first preparation compiles the shared hardware once and takes several minutes. Closing the session window writes the save.', 'Adicione os arquivos ou arraste para a janela e use Prepare. A primeira preparação compila o hardware compartilhado uma vez e leva vários minutos. Fechar a janela da sessão grava o save.'),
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
    platform: both('Windows x64 tested · Linux and macOS packages not validated', 'Windows x64 testado · pacotes Linux e macOS não validados'),
    requirements: [
      both('Windows 10/11 x64 is where games were played. Linux (glibc 2.39+, X11 or XWayland) and macOS 12+ packages exist but were never run on a real display, audio device or controller.', 'O Windows 10/11 x64 é onde os jogos foram jogados. Existem pacotes para Linux (glibc 2.39+, X11 ou XWayland) e macOS 12+, mas nunca rodaram numa tela, saída de áudio ou controle reais.'),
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
        body: both('Add the IPL on the Firmware page, add your cartridges, Prepare, then Play. Escape or closing the window ends the session and writes the save.', 'Adicione a IPL na página Firmware, adicione seus cartuchos, use Prepare e depois Play. Esc ou fechar a janela encerra a sessão e grava o save.'),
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
    audience: 'developers',
    platform: both('Build from source · Windows x64', 'Compilação a partir do código · Windows x64'),
    requirements: [
      both('Git, PowerShell 7, Python 3.10+, CMake 3.24+, Ninja, Visual Studio 2022 C++ Build Tools with the Windows SDK, and Qt 6.8 for the launcher. Nothing is installed automatically.', 'Git, PowerShell 7, Python 3.10+, CMake 3.24+, Ninja, Visual Studio 2022 C++ Build Tools com o Windows SDK e Qt 6.8 para o launcher. Nada é instalado automaticamente.'),
      both('A CPU with four or more cores. A first preparation can be long: LEGO Batman took about two hours.', 'Uma CPU com quatro núcleos ou mais. A primeira preparação pode demorar: LEGO Batman levou cerca de duas horas.'),
      both('A UMD ISO, PBP, ELF or PRX that you dumped yourself.', 'Um ISO de UMD, PBP, ELF ou PRX extraído por você.'),
    ],
    steps: [
      {
        title: both('Build and test', 'Compile e teste'),
        body: both('Run this from an x64 developer shell.', 'Rode isto num shell de desenvolvedor x64.'),
        code: [
          {
            label: 'PowerShell',
            text: './scripts/bootstrap.ps1\ncmake -S . -B build -G "Visual Studio 17 2022" -A x64 -DCMAKE_PREFIX_PATH=<Qt 6.8 msvc2022_64>\ncmake --build build --config Release --parallel 3\nctest --test-dir build -C Release --output-on-failure',
          },
        ],
      },
      {
        title: both('Prepare and play a game', 'Prepare e jogue'),
        body: both('Put games in content/games (ignored by Git). The script does the same steps as the launcher: identify, import, prepare and play.', 'Coloque os jogos em content/games (ignorada pelo Git). O script faz os mesmos passos do launcher: identify, import, prepare e play.'),
        code: [{ label: 'shell', text: 'python scripts/psp.py play content/games/your-game.iso' }],
      },
    ],
    expect: [
      both('LEGO Batman reaches Gotham gameplay at about 15–19 FPS. Only the PSP-1000 model is functional.', 'LEGO Batman chega ao gameplay em Gotham a cerca de 15–19 FPS. Só o modelo PSP-1000 funciona.'),
      both('A Windows preview package is described in the README but has not been published yet.', 'O README descreve um pacote de preview para Windows, mas ele ainda não foi publicado.'),
    ],
    docs: [
      { label: both('Build from source (README)', 'Compilar a partir do código (README)'), path: '#build-from-source' },
      { label: both('Compatibility', 'Compatibilidade'), path: '#compatibility' },
      { label: both('Testing', 'Testes'), path: 'blob/main/docs/testing.md' },
    ],
  },
  {
    slug: 'psvita-native',
    audience: 'developers',
    platform: both('Build from source · Windows x64 · homebrew only', 'Compilação a partir do código · Windows x64 · só homebrew'),
    requirements: [
      both('A Windows x64 developer environment with C++20, CMake 3.24+, Ninja, Python 3.11+ and clang-cl on PATH.', 'Um ambiente de desenvolvimento Windows x64 com C++20, CMake 3.24+, Ninja, Python 3.11+ e clang-cl no PATH.'),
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
      both('VitaSDK samples run with video, audio and input, and a GXM triangle is drawn through the original shaders. The Vita shell starts executing but draws nothing yet.', 'Os exemplos do VitaSDK rodam com vídeo, áudio e entrada, e um triângulo GXM é desenhado pelos shaders originais. O shell do Vita começa a executar, mas ainda não desenha nada.'),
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
    platform: both('Build from source · Windows x64 only for the game window · Linux and macOS via CI for the CLI', 'Compilação a partir do código · janela de jogo só no Windows x64 · Linux e macOS pela CI para a CLI'),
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
        body: both('inspect prints the header fields and two SHA-256 digests as JSON. import stores a small record with the file’s absolute path, so keep that folder private. The ROM itself is never copied.', 'O inspect mostra os campos do cabeçalho e dois SHA-256 em JSON. O import grava um pequeno registro com o caminho absoluto do arquivo, então mantenha essa pasta privada. A ROM em si nunca é copiada.'),
        code: [{ label: 'shell', text: 'n64-native inspect game.z64\nn64-native import game.z64 .local/catalog\nn64-native list .local/catalog' }],
      },
      {
        title: both('Set up the compiler, graphics and window (Windows x64)', 'Prepare o compilador, os gráficos e a janela (Windows x64)'),
        body: both('Each bootstrap downloads pinned sources, checks them and builds locally: N64Recomp, then paraLLEl-RDP, then SDL. The two tests check the project’s own homebrew and the Vulkan path.', 'Cada bootstrap baixa fontes com versão fixada, confere e compila localmente: N64Recomp, depois paraLLEl-RDP, depois SDL. Os dois testes conferem o homebrew do próprio projeto e o caminho em Vulkan.'),
        code: [{ label: 'Windows · PowerShell', text: '.\\scripts\\devshell.cmd python scripts/bootstrap_aot.py\n.\\scripts\\devshell.cmd python scripts/bootstrap_gpu.py\n.\\scripts\\devshell.cmd python scripts/bootstrap_session.py\n.\\scripts\\devshell.cmd python tests/native_aot.py\n.\\scripts\\devshell.cmd python tests/native_aot.py --original-gpu' }],
      },
      {
        title: both('Run a cartridge in a window', 'Rode um cartucho numa janela'),
        body: both('--passes lets the first runs stop on new code, compile it and start over; a cold run can take several minutes. Keyboard: arrows for the stick, Z/X for A/B, Space for Z, Enter for Start, Q/E for L/R, WASD for the D-pad, IJKL for the C buttons. Standard SDL gamepads work too. Closing the window keeps completed saves.', 'O --passes deixa as primeiras execuções pararem em código novo, compilarem e recomeçarem; uma execução a frio pode levar vários minutos. Teclado: setas para o analógico, Z/X para A/B, Espaço para Z, Enter para Start, Q/E para L/R, WASD para o direcional, IJKL para os botões C. Controles SDL padrão também funcionam. Fechar a janela preserva os saves concluídos.'),
        code: [{ label: 'Windows · PowerShell', text: '.\\scripts\\devshell.cmd python scripts/aot.py run game.z64 --ipl3 --pif "path\\to\\pif.bin" --original-gpu --passes 48\n.\\scripts\\devshell.cmd python scripts/aot.py run game.z64 --ipl3 --pif "path\\to\\pif.bin" --original-gpu --play' }],
      },
    ],
    expect: [
      both('Only Ocarina of Time (CZLE revision 2) has been taken through boot, title, file selection and save creation. On the scripted route it runs at about half of real speed, and gameplay is not verified. Other cartridges may stop at an explicit boundary (exit 3).', 'Só o Ocarina of Time (CZLE revisão 2) foi levado pelo boot, título, seleção de arquivo e criação de save. Na rota roteirizada, roda a cerca de metade da velocidade real, e o gameplay não está verificado. Outros cartuchos podem parar num limite explícito (saída 3).'),
      both('Keep .local/aot/ and .local/saves/ private: they hold translated code, observed microcode and your saves. Only run files you trust.', 'Mantenha .local/aot/ e .local/saves/ privadas: elas guardam código traduzido, microcódigo observado e seus saves. Só rode arquivos confiáveis.'),
    ],
    docs: [
      { label: both('Build from source (README)', 'Compilar a partir do código (README)'), path: '#build-from-source' },
      { label: both('Project status', 'Status do projeto'), path: 'blob/main/STATUS.md' },
      { label: both('Architecture', 'Arquitetura'), path: 'blob/main/docs/architecture.md' },
    ],
  },
];
