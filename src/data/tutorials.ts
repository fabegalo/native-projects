/**
 * Getting-started tutorials. Every step and command comes from the project's
 * own README and guides on `main` (reviewed 27 Dec 2026). Do not add steps, platforms or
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
  /** Exact files to look for, with their size in bytes. */
  files?: { name: string; size: number }[];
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
  /** Something the reader has to know before starting. */
  warning?: { title: L; body: L };
  /** Messages the program shows, and what to do about each. */
  trouble?: { message: L; fix: L }[];
  extra?: { title: L; rows: { key: string; value: L }[] };
  docs: { label: L; path: string }[];
}

const both = (en: string, pt: string): L => ({ en, pt });

export const tutorials: Tutorial[] = [
  {
    slug: 'x360-native',
    audience: 'users',
    platform: both('Windows x64 (packages also exist for Windows ARM64, Linux and macOS)', 'Windows x64 (também há pacotes para Windows ARM64, Linux e macOS)'),
    warning: {
      title: both('Two fonts are missing from Microsoft’s download', 'Faltam duas fontes no download da Microsoft'),
      body: both('The dashboard needs XenonJKLatin.xtt and XenonCLatin.xtt, which stay in the console’s own memory and are not in the update. There is no official download for them. Without both, the launcher cannot prepare the dashboard, and games start from it. Make sure you can get them from your console before you begin.', 'A dashboard precisa de XenonJKLatin.xtt e XenonCLatin.xtt, que ficam na memória do próprio console e não vêm na atualização. Não existe download oficial delas. Sem as duas, o aplicativo não consegue preparar a dashboard, e é por ela que os jogos iniciam. Antes de começar, veja se você consegue obtê-las do seu console.'),
    },
    requirements: [
      both('Only Windows x64 has a verified dashboard-to-game session. Other packages pass build checks.', 'Só o Windows x64 tem uma sessão validada da dashboard ao jogo. Os demais pacotes passaram nos testes de compilação.'),
      both('A Direct3D 12 GPU for Xenos, the primary renderer. The Native renderer is experimental.', 'GPU com Direct3D 12 para o Xenos, renderizador principal. O Native é experimental.'),
      both('Dashboard 17559 (step 3), two fonts from your own console (step 4) and games you own and may use. The package includes no Xbox content.', 'Dashboard 17559 (passo 3), duas fontes do seu próprio console (passo 4) e jogos próprios de uso autorizado. O pacote não inclui conteúdo do Xbox.'),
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
        title: both('Download the Dashboard 17559 update', 'Baixe a atualização da Dashboard 17559'),
        body: both('Download Microsoft’s USB update (17559, November 2019) and keep the ZIP intact. It has everything the dashboard needs except the two fonts in the next step.', 'Baixe a atualização USB da Microsoft (17559, novembro de 2019) e mantenha o ZIP intacto. Ela tem tudo de que a dashboard precisa, menos as duas fontes do próximo passo.'),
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
        note: both('This site hosts no Xbox files. Avoid third-party copies.', 'Este site não hospeda arquivos do Xbox. Evite cópias de terceiros.'),
      },
      {
        title: both('Get the two missing fonts', 'Consiga as duas fontes que faltam'),
        body: both('Copy these two files from the flash memory of your own console. They have to be the complete base fonts of the 17559 set, with exactly these sizes. Upper or lower case in the name does not matter.', 'Copie estes dois arquivos da memória flash do seu próprio console. Eles precisam ser as fontes base completas do conjunto da 17559, com exatamente estes tamanhos. Letras maiúsculas ou minúsculas no nome não fazem diferença.'),
        files: [
          { name: 'XenonJKLatin.xtt', size: 1736704 },
          { name: 'XenonCLatin.xtt', size: 1159168 },
        ],
        note: both('The update does have two files with almost the same name, ending in .xttp. They only complement the fonts and are much smaller. Renaming them to .xtt does not work. This site and the project do not provide the fonts.', 'A atualização até traz dois arquivos com quase o mesmo nome, terminados em .xttp. Eles só complementam as fontes e são bem menores. Renomear para .xtt não funciona. Este site e o projeto não fornecem as fontes.'),
      },
      {
        title: both('Import the dashboard, the fonts and your games', 'Importe a dashboard, as fontes e seus jogos'),
        body: both('Add the ZIP or the extracted $SystemUpdate folder, then the two fonts. They can go in separately. When the launcher says the import is finished, add your games as disc images, extracted discs or STFS packages.', 'Adicione o ZIP ou a pasta $SystemUpdate extraída e depois as duas fontes. Eles podem entrar separados. Quando o aplicativo mostrar “Importação concluída”, adicione os jogos como imagens de disco, discos extraídos ou pacotes STFS.'),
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
    trouble: [
      {
        message: both('Partial import · Component not found: xenonjklatin.xtt or xenonclatin.xtt', 'Importação parcial · Componente não encontrado: xenonjklatin.xtt ou xenonclatin.xtt'),
        fix: both('The update went in, but the fonts are still missing. Import the two complete fonts (step 4). What was already imported is kept.', 'A atualização entrou, mas ainda faltam as fontes. Importe as duas fontes completas (passo 4). O que já foi importado é mantido.'),
      },
      {
        message: both('Component differs from the verified set', 'Componente diferente do conjunto verificado'),
        fix: both('The name is right, but the content is not. It may be a renamed .xttp file, an incomplete copy or a font from another dashboard version. Check the size in step 4.', 'O nome está certo, mas o conteúdo não. Pode ser um arquivo .xttp renomeado, uma cópia incompleta ou uma fonte de outra versão da dashboard. Confira o tamanho no passo 4.'),
      },
      {
        message: both('Available in the package: font update xenonjklatin.xttp', 'Disponível no pacote: atualização de fonte xenonjklatin.xttp'),
        fix: both('This is not an error in your download. The launcher found the complement and still needs the matching .xtt font.', 'Não é erro no seu download. O aplicativo achou o complemento e ainda precisa da fonte .xtt correspondente.'),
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
    platform: both('Windows 11 x64 · original dashboard from your own console files', 'Windows 11 x64 · dashboard original com os arquivos do seu console'),
    requirements: [
      both('Windows 11 x64 with Developer Mode on, Python 3, CMake and MSVC x64 (C++20).', 'Windows 11 x64 com o Modo de Desenvolvedor ligado, Python 3, CMake e MSVC x64 (C++20).'),
      both('The system files extracted from your own Xbox One.', 'Os arquivos de sistema extraídos do seu próprio Xbox One.'),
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
        title: both('Prepare the original dashboard', 'Prepare a dashboard original'),
        body: both('Point the script at the console files you extracted. It checks each file and prepares the dashboard once.', 'Aponte o script para os arquivos do console que você extraiu. Ele confere cada arquivo e prepara a dashboard uma única vez.'),
        code: [{ label: 'Windows', text: 'python tools/systemos_shell.py /path/to/extracted/Xbox' }],
      },
      {
        title: both('Add a profile and your games, then start', 'Adicione um perfil e seus jogos e inicie'),
        body: both('xone-launcher does the same from a window: it adds games, chooses the profile and the graphics driver, and starts a title through the dashboard.', 'O xone-launcher faz o mesmo por uma janela: adiciona jogos, escolhe o perfil e o driver gráfico e inicia um jogo pela dashboard.'),
        code: [{ label: 'Windows', text: 'xone-native profile "Player"\nxone-native import /path/to/games\nxone-native' }],
      },
      {
        title: both('Inspect files (optional)', 'Inspecione arquivos (opcional)'),
        body: both('The read-only inspector reports XVD and PE32+ metadata. It never copies, unpacks, decrypts, modifies or executes the input.', 'O inspetor somente leitura informa metadados de XVD e PE32+. Ele nunca copia, descompacta, descriptografa, modifica ou executa a entrada.'),
        code: [{ label: 'shell', text: './build/xone-native inspect /path/to/system.xvd --json\n./build/xone-native inspect /path/to/component.exe' }],
      },
    ],
    extra: {
      title: both('Controls', 'Controles'),
      rows: [
        { key: 'Home', value: both('Back to the dashboard', 'Voltar à dashboard') },
        { key: 'Xbox', value: both('Open the console’s own Guide', 'Abrir o Guide do próprio console') },
      ],
    },
    expect: [
      both('The source archive is not a playable application.', 'O arquivo de código-fonte não é um aplicativo pronto para jogar.'),
      both('Sonic Mania and Forza Horizon 2 start from the original dashboard. Neither is certified, and accounts, network and store do not work.', 'Sonic Mania e Forza Horizon 2 iniciam pela dashboard original. Nenhum é certificado, e contas, rede e loja não funcionam.'),
      both('Profiles, settings, the library and title saves live in %LOCALAPPDATA%\\xone-native (override with XONE_NATIVE_HOME).', 'Perfis, configurações, biblioteca e saves dos títulos ficam em %LOCALAPPDATA%\\xone-native (altere com XONE_NATIVE_HOME).'),
    ],
    docs: [
      { label: both('Try it (README)', 'Experimente (README)'), path: '#original-dashboard' },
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
    audience: 'users',
    platform: both('Windows 10 or 11 x64', 'Windows 10 ou 11 x64'),
    requirements: [
      both('Windows 10 or 11, 64-bit. The game test used an 8-core PC with a discrete graphics card.', 'Windows 10 ou 11 de 64 bits. O teste com o jogo usou um PC de 8 núcleos com placa de vídeo dedicada.'),
      both('Internet at the first start: the launcher downloads about 1 GB of tools into its own folder. Nothing is installed in Windows.', 'Internet na primeira abertura: o launcher baixa cerca de 1 GB de ferramentas para a própria pasta. Nada é instalado no Windows.'),
      both('Your own game package with its license file. The launcher links to the firmware files at Sony. Nothing is bundled.', 'Seu próprio pacote de jogo com o arquivo de licença. O launcher aponta para os arquivos de firmware na Sony. Nada vem junto.'),
    ],
    steps: [
      {
        title: both('Download and open the launcher', 'Baixe e abra o launcher'),
        body: both('Get the Windows x64 file from Releases, extract it to a folder where you can write and open psvita-native.exe. The program is not signed, so Windows may ask for confirmation the first time. The launcher then downloads its tools.', 'Baixe em Releases o arquivo para Windows x64, extraia numa pasta em que você possa gravar e abra o psvita-native.exe. O programa não é assinado, então o Windows pode pedir confirmação na primeira vez. Depois o launcher baixa as ferramentas.'),
      },
      {
        title: both('Create the console', 'Crie o console'),
        body: both('The Console page links to the firmware files at Sony. Choose the files you downloaded, and it creates a console with a memory card.', 'A página Console aponta para os arquivos de firmware na Sony. Escolha os arquivos que você baixou, e ela cria um console com cartão de memória.'),
      },
      {
        title: both('Add a game', 'Adicione um jogo'),
        body: both('Add your package with its license file, then install and prepare it. The first preparation takes a while.', 'Adicione o seu pacote com o arquivo de licença, depois instale e prepare. A primeira preparação demora.'),
      },
      {
        title: both('Play from the original home screen', 'Jogue pela tela inicial original'),
        body: both('Open the console and start the game from its LiveArea, using the mouse as touch. Controllers work as soon as they are connected.', 'Abra o console e inicie o jogo pela LiveArea dele, usando o mouse como toque. Controles funcionam assim que são conectados.'),
      },
    ],
    expect: [
      both('LEGO The Hobbit (PCSB00503) is the only retail game tried, up to its first level, mostly at 30 frames per second. It was tested with the same source code, not with this package.', 'LEGO The Hobbit (PCSB00503) é o único jogo comercial testado, até a primeira fase, quase sempre a 30 quadros por segundo. O teste usou o mesmo código-fonte, e não este pacote.'),
      both('Other games may stop and show the reason. In this version some Settings pages stop, and leaving the console idle ends the session.', 'Outros jogos podem parar e mostrar o motivo. Nesta versão, algumas páginas das Configurações param, e deixar o console parado encerra a sessão.'),
      both('The rear touch pad, motion sensors, cameras, microphone and network are not connected, and controls cannot be changed.', 'O painel de toque traseiro, os sensores de movimento, as câmeras, o microfone e a rede não estão ligados, e os controles não podem ser alterados.'),
    ],
    extra: {
      title: both('Keyboard', 'Teclado'),
      rows: [
        { key: 'W A S D', value: both('Left stick', 'Analógico esquerdo') },
        { key: 'I J K L', value: both('Right stick', 'Analógico direito') },
        { key: '← ↑ ↓ →', value: both('D-pad', 'Direcional') },
        { key: 'Z / X / C / V', value: both('Cross / Circle / Square / Triangle', 'X / Círculo / Quadrado / Triângulo') },
        { key: 'Q / E', value: both('L / R', 'L / R') },
        { key: 'Enter / Space', value: both('Start / Select', 'Start / Select') },
        { key: 'Home', value: both('PS button', 'Botão PS') },
      ],
    },
    docs: [
      { label: both('Download (README)', 'Download (README)'), path: '#download' },
      { label: both('Compatibility', 'Compatibilidade'), path: 'blob/main/docs/compatibility.md' },
      { label: both('Build from source (README)', 'Compilar a partir do código (README)'), path: '#build-and-run' },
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
        body: both('On Windows, run these from PowerShell at the repository root. The first command installs the pinned LLVM inside the project folder.', 'No Windows, rode estes comandos no PowerShell a partir da raiz do repositório. O primeiro instala o LLVM fixado dentro da pasta do projeto.'),
        code: [
          { label: 'Windows · PowerShell', text: 'python scripts/bootstrap_llvm.py\n.\\scripts\\devshell.cmd cmake --preset release\n.\\scripts\\devshell.cmd cmake --build --preset release\nctest --preset release\n.\\.local\\build\\release\\n64-native.exe --version' },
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
      both('Ocarina of Time (CZLE revision 2) has been taken through boot, title, file selection and an in-game save restored in a new process; Star Fox 64, Super Mario 64 and Turok 3 reach their first screens or levels with scripted input. On an idle Ryzen 7 5700X3D with an RTX 4070, Ocarina of Time and Star Fox 64 held full speed in a window; other programs using the CPU can slow them. Gameplay with a physical controller is not verified. Other cartridges may stop at an explicit boundary (exit 3).', 'O Ocarina of Time (CZLE revisão 2) foi levado pelo boot, título, seleção de arquivo e um save feito no jogo restaurado num novo processo; Star Fox 64, Super Mario 64 e Turok 3 chegam às primeiras telas ou fases com entrada roteirizada. Num Ryzen 7 5700X3D ocioso com uma RTX 4070, Ocarina of Time e Star Fox 64 mantiveram a velocidade total em janela; outros programas usando a CPU podem deixá-los lentos. O gameplay com controle físico não está verificado. Outros cartuchos podem parar num limite explícito (saída 3).'),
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
    audience: 'users',
    platform: both('Windows x64 (packages also exist for Linux and macOS on Apple silicon)', 'Windows x64 (também há pacotes para Linux e macOS em Apple Silicon)'),
    requirements: [
      both('Windows 10 or 11 x64, Linux with glibc 2.35 or later on x64 or ARM64, or macOS 13.3 or later on Apple silicon. Games have started on Windows x64 and Linux x64.', 'Windows 10 ou 11 x64, Linux com glibc 2.35 ou mais novo em x64 ou ARM64, ou macOS 13.3 ou mais novo em Apple Silicon. Jogos já iniciaram no Windows x64 e no Linux x64.'),
      both('The original firmware of your console, a 512 KiB file. Nothing is bundled.', 'O firmware original do seu console, um arquivo de 512 KiB. Nada vem junto.'),
      both('Your own games as CUE sheets with their BIN tracks, with raw 2352-byte sectors.', 'Seus próprios jogos em arquivos CUE com as faixas BIN, com setores brutos de 2352 bytes.'),
    ],
    steps: [
      {
        title: both('Download and open the launcher', 'Baixe e abra o launcher'),
        body: both('Get the package for your system from Releases, extract all of it to a folder of your own and open ps1-native. The programs are not signed: SmartScreen may ask before the first start, and Windows 11 with Smart App Control turned on blocks them. On macOS, run these commands first.', 'Baixe em Releases o pacote do seu sistema, extraia tudo numa pasta sua e abra o ps1-native. Os programas não são assinados: o SmartScreen pode perguntar antes da primeira abertura, e o Windows 11 com o Controle Inteligente de Aplicativos ligado bloqueia os programas. No macOS, rode antes estes comandos.'),
        code: [{ label: 'macOS', text: 'xcode-select --install\nxattr -dr com.apple.quarantine <extracted-folder>' }],
      },
      {
        title: both('Add your BIOS', 'Adicione sua BIOS'),
        body: both('Choose Add BIOS and pick your firmware file. Then choose Prepare the console, which takes about a minute, once.', 'Escolha Adicionar BIOS e selecione o arquivo de firmware. Depois escolha Preparar o console, o que leva cerca de um minuto, uma única vez.'),
      },
      {
        title: both('Add and prepare a game', 'Adicione e prepare um jogo'),
        body: both('Choose Add game and pick its CUE sheet, or drop the game’s folder on the window. Prepare it once, which takes one to two minutes, then choose Play. No internet is used on Windows and Linux.', 'Escolha Adicionar jogo e selecione o arquivo CUE, ou solte a pasta do jogo na janela. Prepare uma única vez, o que leva de um a dois minutos, e escolha Jogar. No Windows e no Linux, nada disso usa a internet.'),
      },
      {
        title: both('Choose the picture (optional)', 'Escolha a imagem (opcional)'),
        body: both('Fidelity is the original picture and the default. In the settings, Enhanced draws at 2, 4 or 8 times the resolution with smooth textures, and the tube television effect imitates a composite or RGB cable.', 'Fidelity é a imagem original e o padrão. Nos ajustes, Enhanced desenha a 2, 4 ou 8 vezes a resolução com texturas suaves, e o efeito de TV de tubo imita um cabo composto ou RGB.'),
      },
    ],
    expect: [
      both('Crash Bandicoot, Tetris Plus, Stuart Little 2 and Driver 2 (US) reached their first levels. Other games may stop with a message, mainly those that compress their code.', 'Crash Bandicoot, Tetris Plus, Stuart Little 2 e Driver 2 (EUA) chegaram às primeiras fases. Outros jogos podem parar com uma mensagem, principalmente os que comprimem o código.'),
      both('The first gamepad shares controller 1 with the keyboard, and a second one is controller 2. In this version they are digital, without sticks or vibration.', 'O primeiro gamepad divide o controle 1 com o teclado, e um segundo é o controle 2. Nesta versão eles são digitais, sem analógicos nem vibração.'),
      both('If a game reaches code that was not prepared, the session stops, prepares it and asks you to start again.', 'Se o jogo chegar a um código que não foi preparado, a sessão para, prepara esse código e pede que você inicie de novo.'),
      both('To update, extract the new version over the old folder, or move .local (saves and preparations), bios and games to the new one.', 'Para atualizar, extraia a versão nova sobre a pasta antiga, ou mova .local (saves e preparações), bios e games para a nova.'),
    ],
    extra: {
      title: both('Keyboard', 'Teclado'),
      rows: [
        { key: '← ↑ ↓ →', value: both('Directions', 'Direcionais') },
        { key: 'Z / X / A / S', value: both('Cross / Circle / Square / Triangle', 'X / Círculo / Quadrado / Triângulo') },
        { key: 'Q / W / 1 / 2', value: both('L1 / R1 / L2 / R2', 'L1 / R1 / L2 / R2') },
        { key: 'Enter / Backspace', value: both('Start / Select', 'Start / Select') },
        { key: 'F10', value: both('Open or close the lid', 'Abrir ou fechar a tampa') },
        { key: 'F9', value: both('Next disc of the game', 'Próximo disco do jogo') },
        { key: 'F6', value: both('Smooth textures in Enhanced', 'Texturas suaves na Enhanced') },
        { key: 'F8', value: both('Compare Enhanced with the original', 'Comparar Enhanced com a original') },
        { key: 'F7', value: both('Tube television: composite, RGB, off', 'TV de tubo: composto, RGB, desligada') },
        { key: 'F11 / Esc', value: both('Fullscreen / quit', 'Tela cheia / sair') },
      ],
    },
    docs: [
      { label: both('Install (README)', 'Instalação (README)'), path: '#install' },
      { label: both('What was tested', 'O que foi testado'), path: 'blob/main/STATUS.md' },
      { label: both('Build from source (README)', 'Compilar a partir do código (README)'), path: '#build-from-source' },
    ],
  },
  {
    slug: 'xbox-native',
    audience: 'developers',
    platform: both('Command-line tool for Windows, Linux and macOS · no game runs yet', 'Ferramenta de linha de comando para Windows, Linux e macOS · nenhum jogo roda ainda'),
    requirements: [
      both('CMake 3.20 or newer and a C++20 compiler. The commands below use Ninja.', 'CMake 3.20 ou mais novo e um compilador C++20. Os comandos abaixo usam o Ninja.'),
      both('On Linux, the OpenSSL development package (libcrypto 1.1 or newer).', 'No Linux, o pacote de desenvolvimento do OpenSSL (libcrypto 1.1 ou mais novo).'),
      both('Your own games, as extracted folders or uncompressed XDVDFS images. Nothing is bundled.', 'Seus próprios jogos, em pastas extraídas ou imagens XDVDFS sem compressão. Nada vem junto.'),
    ],
    steps: [
      {
        title: both('Build and test', 'Compile e teste'),
        body: both('Run these from the root of the repository.', 'Rode estes comandos na raiz do repositório.'),
        code: [
          { label: 'Ninja', text: 'git clone https://github.com/fabegalo/xbox-native.git\ncd xbox-native\ncmake -S . -B .local/build -G Ninja -DCMAKE_BUILD_TYPE=Release\ncmake --build .local/build\nctest --test-dir .local/build --output-on-failure' },
          { label: 'Visual Studio', text: 'cmake -S . -B .local/build\ncmake --build .local/build --config Release\nctest --test-dir .local/build -C Release --output-on-failure' },
        ],
      },
      {
        title: both('Create the library', 'Crie a biblioteca'),
        body: both('This makes the games/ and bios/ folders. Use another path in place of the dot to keep them elsewhere. With Visual Studio, the program is in .local/build/Release.', 'Isto cria as pastas games/ e bios/. Para usar outro lugar, troque o ponto pelo caminho. Com o Visual Studio, o programa fica em .local/build/Release.'),
        code: [{ label: 'shell', text: '.local/build/xbox-native init .' }],
      },
      {
        title: both('Identify a game', 'Identifique um jogo'),
        body: both('Both commands accept an XBE, a folder with default.xbe or a disc image. inspect shows the title, ID, version and region; identify gives the SHA-256 of the executable.', 'Os dois comandos aceitam um XBE, uma pasta com default.xbe ou uma imagem de disco. O inspect mostra título, ID, versão e região; o identify informa o SHA-256 do executável.'),
        code: [{ label: 'shell', text: '.local/build/xbox-native inspect <path>\n.local/build/xbox-native identify <path>' }],
      },
    ],
    expect: [
      both('The tool only identifies files. It does not boot the console or run games.', 'A ferramenta só identifica arquivos. Ela não inicia o console nem roda jogos.'),
      both('Originals are read in place and never changed.', 'Os originais são lidos onde estão e nunca são alterados.'),
    ],
    docs: [
      { label: both('Set up a library (README)', 'Criar a biblioteca (README)'), path: '#set-up-a-library' },
      { label: both('Development status', 'Estado do projeto'), path: 'blob/main/STATUS.md' },
    ],
  },
];
