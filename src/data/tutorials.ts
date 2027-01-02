/**
 * Getting-started tutorials. Every step and command comes from the project's
 * own README and guides on `main` (reviewed 2 Jan 2027). Do not add steps, platforms or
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
  /** Official source only: never a mirror or a rehosted copy. Per language when the source has one page for each. */
  href: string | L;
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

/** Clone and build steps that nes, dreamcast, neogeo and switch share. */
const sourceSteps = (slug: Slug, { submodules = false, ninja = false } = {}): Step[] => [
  {
    title: both('Get the code', 'Baixe o código'),
    body: both('On Windows, use a Visual Studio developer PowerShell for this step and the next one.', 'No Windows, use o PowerShell de desenvolvedor do Visual Studio neste passo e no próximo.'),
    code: [{ label: 'git', text: `git clone ${submodules ? '--recurse-submodules ' : ''}https://github.com/fabegalo/${slug}\ncd ${slug}` }],
  },
  {
    title: both('Build', 'Compile'),
    body: both('The README also covers Windows ARM64. On Linux ARM64 or macOS, change the first line to linux-arm64, macos-x64 or macos-arm64.', 'O README também explica o Windows ARM64. No Linux ARM64 ou no macOS, troque a primeira linha por linux-arm64, macos-x64 ou macos-arm64.'),
    code: [
      {
        label: 'Windows x64 (PowerShell)',
        text: [
          '$tools = python scripts/bootstrap_cmake.py',
          'python scripts/bootstrap_qt.py windows-x64 --root .local/qt --cache .local/downloads',
          `& "$tools/cmake.exe" -S . -B build ${ninja ? '-G Ninja "-DCMAKE_TOOLCHAIN_FILE=scripts/windows_llvm.cmake"' : '-A x64'} "-DCMAKE_PREFIX_PATH=$PWD/.local/qt/windows-x64"`,
          '& "$tools/cmake.exe" --build build --config Release --parallel 2',
          '& "$tools/cmake.exe" --install build --config Release --prefix stage',
        ].join('\n'),
      },
      {
        label: 'Linux / macOS',
        text: [
          'kit=linux-x64',
          'tools="$(python3 scripts/bootstrap_cmake.py)"',
          'python3 scripts/bootstrap_qt.py "$kit" --root .local/qt --cache .local/downloads',
          '"$tools/cmake" -S . -B build -DCMAKE_BUILD_TYPE=Release "-DCMAKE_PREFIX_PATH=$PWD/.local/qt/$kit"',
          '"$tools/cmake" --build build --parallel 2',
          '"$tools/cmake" --install build --prefix stage',
        ].join('\n'),
      },
    ],
  },
];

/** neogeo and switch only check files for now. */
const fileCheckGuide = (slug: Slug, files: L, example: string, note: L, ninja = false): Tutorial => ({
  slug,
  audience: 'developers',
  platform: both('Windows, Linux and macOS 14.4 or later · checks files, does not run games', 'Windows, Linux e macOS 14.4 ou mais novo · verifica arquivos, não roda jogos'),
  requirements: [
    ninja
      ? both('Git, Python 3.12 or later and curl, plus Ninja on Windows. The scripts download CMake 4.5.2, Qt 6.12.1 and, on Windows, the LLVM compiler.', 'Git, Python 3.12 ou mais novo e curl, e também o Ninja no Windows. Os scripts baixam o CMake 4.5.2, o Qt 6.12.1 e, no Windows, o compilador LLVM.')
      : both('Git, Python 3.12 or later and curl. The scripts download CMake 4.5.2 and Qt 6.12.1.', 'Git, Python 3.12 ou mais novo e curl. Os scripts baixam o CMake 4.5.2 e o Qt 6.12.1.'),
    both('On Windows, Visual Studio with the C++ desktop tools and the Windows SDK. On Linux and macOS, a C++20 compiler and bsdtar.', 'No Windows, o Visual Studio com as ferramentas de C++ para desktop e o Windows SDK. No Linux e no macOS, um compilador C++20 e o bsdtar.'),
    files,
  ],
  steps: [
    ...sourceSteps(slug, { ninja }),
    {
      title: both('Check a file', 'Verifique um arquivo'),
      body: both(
        `Open the ${slug} program in the stage folder, choose Add files and pick ${example}. It enters the library, and its details show what was found.`,
        `Abra o programa ${slug} na pasta stage, clique em Adicionar arquivos e escolha ${example}. Ele entra na biblioteca, e os detalhes mostram o que foi encontrado.`,
      ),
      note,
    },
  ],
  expect: [
    both('You see what the file contains. No game starts yet.', 'Você vê o que há no arquivo. Nenhum jogo inicia ainda.'),
    both('Your files are only read, never changed.', 'Os seus arquivos são apenas lidos, nunca alterados.'),
  ],
  docs: [
    { label: both('Development status', 'Estado do projeto'), path: 'blob/main/STATUS.md' },
    { label: both('Build from source (README)', 'Compilar a partir do código (README)'), path: '#build-from-source' },
  ],
});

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
      both('Internet for the first preparation. Python, CMake and Ninja are included.', 'Internet na primeira preparação. Python, CMake e Ninja já vêm incluídos.'),
    ],
    steps: [
      {
        title: both('Download and extract the package', 'Baixe e extraia o pacote'),
        body: both('Pick the archive for your OS and CPU. Extract all files. On Windows, you can run the included verifier.', 'Escolha o arquivo do seu sistema e processador. Extraia tudo. No Windows, você pode usar o verificador incluído.'),
        code: [{ label: 'Windows', text: 'tools\\python\\python.exe verify-package.py .' }],
      },
      {
        title: both('Start the launcher', 'Abra o launcher'),
        body: both('If components are missing, choose Configure and continue. On Windows, the launcher downloads Microsoft’s installer with the right parts selected. On Ubuntu 24.04 it asks to install packages with APT. On macOS it opens Apple’s developer tools installer and offers Homebrew for FFmpeg.', 'Se faltarem componentes, escolha Configure and continue. No Windows, o aplicativo baixa o instalador da Microsoft com as partes certas selecionadas. No Ubuntu 24.04, pede autorização para instalar pacotes pelo APT. No macOS, abre o instalador de ferramentas da Apple e oferece o Homebrew para o FFmpeg.'),
        code: [
          { label: 'Windows', text: 'ps2-native.exe' },
          { label: 'Linux', text: './ps2n --check-setup\n./ps2-native' },
          { label: 'macOS', text: 'ps2-native.app/Contents/MacOS/ps2n --check-setup' },
        ],
      },
      {
        title: both('Import a BIOS and a disc, then Play', 'Importe uma BIOS e um disco e aperte Play'),
        body: both('Match the console profile to your BIOS, then use Play or the console actions. The first compilation can take several minutes and several GiB.', 'Escolha o perfil de console correspondente à BIOS e use Play ou as ações do console. A primeira compilação pode levar vários minutos e ocupar vários GiB.'),
        note: both('There is no official download of the PS2 BIOS. It has to come from your own console.', 'Não existe download oficial da BIOS do PS2. Ela precisa vir do seu próprio console.'),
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
    audience: 'users',
    platform: both('Windows 11 x64 · original dashboard from your own console files', 'Windows 11 x64 · dashboard original com os arquivos do seu console'),
    requirements: [
      both('Windows 11 x64 with Developer Mode turned on. Python is included.', 'Windows 11 x64 com o Modo de Desenvolvedor ligado. O Python já vem incluído.'),
      both('The system files extracted from your own Xbox One, in a folder with C, X and Y.', 'Os arquivos de sistema extraídos do seu próprio Xbox One, numa pasta com C, X e Y.'),
      both('Your own games as extracted packages, each with its AppxManifest.xml.', 'Seus próprios jogos em pacotes extraídos, cada um com o AppxManifest.xml.'),
    ],
    steps: [
      {
        title: both('Download and open the launcher', 'Baixe e abra o launcher'),
        body: both('Extract the whole ZIP and open xone-launcher.exe. If it asks for Microsoft Visual C++ 2012 x64, accept the official installer. Microsoft no longer supports that component, and Windows may ask for permission.', 'Extraia o ZIP inteiro e abra o xone-launcher.exe. Se ele pedir o Microsoft Visual C++ 2012 x64, aceite o instalador oficial. A Microsoft não dá mais suporte a esse componente, e o Windows pode pedir permissão.'),
      },
      {
        title: both('Prepare the original dashboard', 'Prepare a dashboard original'),
        body: both('Under Original dashboard, choose Prepare and select the extracted console folder. It takes a few minutes, once.', 'Em Dash original, escolha Preparar e selecione a pasta extraída do console. Leva alguns minutos, uma única vez.'),
        note: both('Microsoft’s offline system update does not replace this folder: its contents are encrypted, and the project cannot open them.', 'A atualização offline da Microsoft não substitui essa pasta: o conteúdo dela é criptografado, e o projeto não consegue abrir.'),
      },
      {
        title: both('Create a profile and add games', 'Crie um perfil e adicione jogos'),
        body: both('Create a profile under Profiles. Then use Add games and choose a game’s folder, or one that holds several. Nothing is copied.', 'Crie um perfil em Perfis. Depois use Adicionar jogos e escolha a pasta de um jogo, ou uma que tenha vários. Nada é copiado.'),
      },
      {
        title: both('Play', 'Jogue'),
        body: both('Choose Play. The original dashboard opens with your profile and starts the game.', 'Escolha Jogar. A dashboard original abre com o seu perfil e inicia o jogo.'),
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
      both('This is a technical preview with serious limits in speed and compatibility. Gameplay and sound are not certified.', 'É uma prévia técnica, com limites sérios de velocidade e compatibilidade. O gameplay e o som não são certificados.'),
      both('In development builds, Sonic Mania and Forza Horizon 2 start from the original dashboard. Accounts, network and store do not work.', 'Em builds de desenvolvimento, Sonic Mania e Forza Horizon 2 iniciam pela dashboard original. Contas, rede e loja não funcionam.'),
      both('Profiles, settings, the library and title saves live in %LOCALAPPDATA%\\xone-native (override with XONE_NATIVE_HOME).', 'Perfis, configurações, biblioteca e saves dos títulos ficam em %LOCALAPPDATA%\\xone-native (altere com XONE_NATIVE_HOME).'),
    ],
    docs: [
      { label: both('Original dashboard (README)', 'Dashboard original (README)'), path: '#original-dashboard' },
      { label: both('Project status', 'Status do projeto'), path: 'blob/main/STATUS.md' },
      { label: both('File inspector and build (README)', 'Inspetor de arquivos e compilação (README)'), path: '#build-from-source' },
      { label: both('Contributing', 'Como contribuir'), path: 'blob/main/CONTRIBUTING.md' },
    ],
  },

  {
    slug: 'ps3-native',
    audience: 'users',
    platform: both('Windows x64 only (preview)', 'Somente Windows x64 (preview)'),
    requirements: [
      both('Windows 10 or 11 x64, a Direct3D 12 GPU and an audio output device.', 'Windows 10 ou 11 x64, uma GPU Direct3D 12 e uma saída de áudio.'),
      both('Internet for the first preparation. If Clang, MSVC or the Windows SDK is missing, Prepare offers Microsoft’s installer with them selected.', 'Internet na primeira preparação. Se faltar o Clang, o MSVC ou o Windows SDK, o Prepare oferece o instalador da Microsoft com eles selecionados.'),
      both('At least 20 GiB free for a preparation. The first one took 20 to 25 minutes per title on a 16-thread PC.', 'Pelo menos 20 GiB livres para uma preparação. A primeira levou de 20 a 25 minutos por título num PC de 16 threads.'),
      both('The official PS3UPDAT.PUP 4.93, your own game folder and the decrypted modules its profile lists, made by you from your own console. The project contains no keys and decrypts nothing.', 'O PS3UPDAT.PUP 4.93 oficial, a pasta do seu próprio jogo e os módulos descriptografados que o perfil dele lista, feitos por você a partir do seu console. O projeto não contém chaves e não descriptografa nada.'),
      both('An XInput controller over USB. The keyboard is not a controller in prepared games.', 'Um controle XInput por USB. Nos jogos preparados o teclado não funciona como controle.'),
    ],
    steps: [
      {
        title: both('Download, extract and run ps3-native.exe', 'Baixe, extraia e rode o ps3-native.exe'),
        body: both('Use a short path, for example C:\\Games\\ps3-native. The binaries are not signed, so SmartScreen may ask you to confirm (More info → Run anyway). Your data lives in %LOCALAPPDATA%\\ps3-native.', 'Use um caminho curto, por exemplo C:\\Games\\ps3-native. Os binários não são assinados, então o SmartScreen pode pedir confirmação (Mais informações → Executar assim mesmo). Seus dados ficam em %LOCALAPPDATA%\\ps3-native.'),
      },
      {
        title: both('Add the firmware and the game', 'Adicione o firmware e o jogo'),
        body: both('Add PS3UPDAT.PUP under Firmware, then import the game folder. Preparation requires a verified title profile.', 'Adicione PS3UPDAT.PUP em Firmware e importe a pasta do jogo. A preparação exige um perfil verificado do título.'),
        links: [
          {
            label: both('How to update the PS3 system software', 'Como atualizar o software do sistema do PS3'),
            href: both('https://www.playstation.com/en-us/support/hardware/ps3/system-software/', 'https://www.playstation.com/pt-br/support/hardware/ps3/system-software/'),
            meta: both('PlayStation Support · version 4.93', 'Suporte PlayStation · versão 4.93'),
          },
          {
            label: both('PS3UPDAT.PUP', 'PS3UPDAT.PUP'),
            href: 'http://dus01.ps3.update.playstation.net/update/ps3/image/us/2026_0318_a2b60b6ac1d2e49e230144345616927c/PS3UPDAT.PUP',
            meta: both('Direct from Sony · 4.93 · about 206 MB', 'Direto da Sony · 4.93 · cerca de 206 MB'),
          },
        ],
        note: both('The file comes straight from Sony. Its server has no HTTPS, so the browser may ask you to confirm the download. This site hosts no firmware.', 'O arquivo vem direto da Sony. O servidor dela não tem HTTPS, então o navegador pode pedir que você confirme o download. Este site não hospeda firmware.'),
      },
      {
        title: both('Choose the modules folder and Prepare', 'Escolha a pasta de módulos e Prepare'),
        body: both('Select the folder of decrypted modules in the game details. The launcher lists missing files and their hashes.', 'Nos detalhes do jogo, escolha a pasta dos módulos descriptografados. O aplicativo lista os arquivos ausentes e seus hashes.'),
      },
      {
        title: both('Set Controls, connect the pad and Play', 'Ajuste Controls, conecte o controle e Play'),
        body: both('Check your local user, then set vibration and the magnetometer under Controls before the first session.', 'Confira o seu usuário local e ajuste a vibração e o magnetômetro em Controls antes da primeira sessão.'),
      },
    ],
    expect: [
      both('Two title revisions have profiles: Angry Birds Trilogy and God of War I. Angry Birds clears levels; God of War reaches first-level combat at about 3 FPS. Both results are from the previous package.', 'Duas revisões de título têm perfil: Angry Birds Trilogy e God of War I. Angry Birds conclui fases; God of War chega ao combate da primeira fase a cerca de 3 FPS. Os dois resultados são do pacote anterior.'),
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
      both('Internet for the first preparation. If Microsoft’s C++ components are missing, the launcher asks to install them. The package includes Python, CMake and Ninja.', 'Internet na primeira preparação. Se faltarem os componentes C++ da Microsoft, o launcher pede autorização para instalar. O pacote inclui Python, CMake e Ninja.'),
      both('Your own cartridges (.md, .gen, .bin, .32x) or CD images (.cue with BINARY tracks). Mega Drive cartridges need no BIOS; Mega-CD and 32X need your own BIOS files.', 'Seus próprios cartuchos (.md, .gen, .bin, .32x) ou imagens de CD (.cue com faixas BINARY). Cartuchos de Mega Drive não precisam de BIOS; Mega-CD e 32X precisam dos seus próprios arquivos de BIOS.'),
    ],
    steps: [
      {
        title: both('Download, extract and run megadrive-native.exe', 'Baixe, extraia e rode o megadrive-native.exe'),
        body: both('Use a short path, for example C:\\Games\\megadrive-native. SmartScreen may ask you to confirm because the binaries are not signed.', 'Use um caminho curto, por exemplo C:\\Games\\megadrive-native. O SmartScreen pode pedir confirmação porque os binários não são assinados.'),
      },
      {
        title: both('BIOS, only for Mega-CD and 32X', 'BIOS, só para Mega-CD e 32X'),
        body: both('Mega-CD wants an unmodified 128 KiB Model 1 BIOS (USA 1.10, Japan 1.00p or Europe 1.00). 32X wants the 68000 vector ROM and both SH-2 boot ROMs in one folder.', 'O Mega-CD pede uma BIOS Model 1 de 128 KiB sem modificação (USA 1.10, Japan 1.00p ou Europe 1.00). O 32X pede a ROM de vetores do 68000 e as duas ROMs de boot do SH-2 numa mesma pasta.'),
        note: both('There is no official download for this. The files have to come from your own console.', 'Não existe download oficial. Os arquivos precisam vir do seu próprio console.'),
      },
      {
        title: both('Library → Prepare → Play', 'Library → Prepare → Play'),
        body: both('Add or drag in files, then choose Prepare. Compiling the shared hardware takes several minutes the first time. Closing the window saves progress.', 'Adicione ou arraste os arquivos e use Prepare. A compilação do hardware compartilhado leva vários minutos na primeira vez. Fechar a janela grava o progresso.'),
      },
    ],
    expect: [
      both('Validated with the previous package: Golden Axe on Mega Drive, the Sega CD USA 1.10 BIOS and Sonic CD’s first stage, and Mortal Kombat II on 32X (35–55 fps). Other games are not certified.', 'Validados com o pacote anterior: Golden Axe no Mega Drive, a BIOS Sega CD USA 1.10 e a primeira fase de Sonic CD, e Mortal Kombat II no 32X (35–55 fps). Outros jogos não são certificados.'),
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
      both('Internet for the first preparation. Python, CMake and Ninja are included, and the launcher asks before it installs a missing compiler: from Microsoft on Windows, from APT, DNF or pacman on Linux, and from Apple on macOS.', 'Internet na primeira preparação. Python, CMake e Ninja já vêm incluídos, e o launcher pergunta antes de instalar o compilador que faltar: da Microsoft no Windows, por APT, DNF ou pacman no Linux e da Apple no macOS.'),
      both('Your own .sfc/.smc cartridges and the 64-byte SPC700 IPL dumped from your own console.', 'Seus próprios cartuchos .sfc/.smc e a IPL do SPC700 de 64 bytes extraída do seu próprio console.'),
    ],
    steps: [
      {
        title: both('Download, extract and start the launcher', 'Baixe, extraia e abra o launcher'),
        body: both('Extract the package to a folder of your own. Open snes-native.exe on Windows, ./snes-native on Linux or snes-native.app on macOS, where the app is not notarized. Settings → Preparation tools shows what is missing.', 'Extraia o pacote numa pasta sua. Abra o snes-native.exe no Windows, o ./snes-native no Linux ou o snes-native.app no macOS, onde o app não é notarizado. Settings → Preparation tools mostra o que está faltando.'),
      },
      {
        title: both('Firmware → Library → Prepare → Play', 'Firmware → Library → Prepare → Play'),
        body: both('Add the IPL under Firmware and the cartridges under Library. After Prepare and Play, press Escape or close the window to end the session and save.', 'Adicione o IPL em Firmware e os cartuchos em Library. Use Prepare e Play. Para encerrar e salvar, pressione Esc ou feche a janela.'),
        note: both('There is no official download of the IPL. It has to come from your own console.', 'Não existe download oficial do IPL. Ele precisa vir do seu próprio console.'),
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
        body: both('In Console, select the official 6.61 update file. The first start installs the PSP system from it. The PSP Go has its own file, which the published version does not accept yet: it needs newer code from the repository.', 'Em Console, selecione o arquivo oficial de atualização 6.61. O primeiro início instala o sistema do PSP a partir dele. O PSP Go tem um arquivo próprio, que a versão publicada ainda não aceita: ele exige o código mais novo do repositório.'),
        links: [
          {
            label: both('PSP 6.61 · EBOOT.PBP', 'PSP 6.61 · EBOOT.PBP'),
            href: 'http://du01.psp.update.playstation.org/update/psp/image/us/2014_1212_6be8878f475ac5b1a499b95ab2f7d301/EBOOT.PBP',
            meta: both('Direct from Sony · every model except the PSP Go · about 33 MB', 'Direto da Sony · todos os modelos, menos o PSP Go · cerca de 33 MB'),
          },
          {
            label: both('PSP Go 6.61 · EBOOT.PBP', 'PSP Go 6.61 · EBOOT.PBP'),
            href: 'http://du01.psp.update.playstation.org/update/psp/image2/us/2014_1212_fd0f7d0798b4f6e6d32ef95836740527/EBOOT.PBP',
            meta: both('Direct from Sony · PSP Go only · about 28 MB', 'Direto da Sony · só para o PSP Go · cerca de 28 MB'),
          },
        ],
        note: both('Sony’s support page for these updates is gone, but the files are still on its server, which has no HTTPS. The browser may ask you to confirm the download. This site hosts no firmware.', 'A página de suporte da Sony para estas atualizações saiu do ar, mas os arquivos continuam no servidor dela, que não tem HTTPS. O navegador pode pedir que você confirme o download. Este site não hospeda firmware.'),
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
        body: both('Download the firmware files below, which are the same ones the Console page links to. They all have the same name, so save each one in its own folder. Then choose them together, in any order, and the launcher creates a console with a memory card.', 'Baixe os arquivos de firmware abaixo, os mesmos para os quais a página Console aponta. Todos têm o mesmo nome, então salve cada um numa pasta. Depois escolha todos juntos, em qualquer ordem, e o launcher cria um console com cartão de memória.'),
        links: [
          {
            label: both('System software 3.74 · PSP2UPDAT.PUP', 'Software do sistema 3.74 · PSP2UPDAT.PUP'),
            href: 'http://dus01.psp2.update.playstation.net/update/psp2/image/2022_0209/rel_f2c7b12fe85496ec88a0391b514d6e3b/PSP2UPDAT.PUP',
            meta: both('Direct from Sony · about 134 MB', 'Direto da Sony · cerca de 134 MB'),
          },
          {
            label: both('Fonts and dictionaries · PSP2UPDAT.PUP', 'Fontes e dicionários · PSP2UPDAT.PUP'),
            href: 'http://dus01.psp2.update.playstation.net/update/psp2/image/2022_0209/sd_59dcf059d3328fb67be7e51f8aa33418/PSP2UPDAT.PUP',
            meta: both('Direct from Sony · about 57 MB', 'Direto da Sony · cerca de 57 MB'),
          },
          {
            label: both('System music, optional · PSP2UPDAT.PUP', 'Músicas do sistema, opcional · PSP2UPDAT.PUP'),
            href: 'http://dus01.psp2.update.playstation.net/update/psp2/image/2022_0209/pre_efd1ef6c1cc2fe92e72e9e783e421237/PSP2UPDAT.PUP',
            meta: both('Direct from Sony · about 129 MB', 'Direto da Sony · cerca de 129 MB'),
          },
          {
            label: both('PS Vita system software', 'Software do sistema do PS Vita'),
            href: both('https://www.playstation.com/en-us/support/hardware/psvita/system-software/', 'https://www.playstation.com/pt-br/support/hardware/psvita/system-software/'),
            meta: both('PlayStation Support · version 3.74', 'Suporte PlayStation · versão 3.74'),
          },
        ],
        note: both('The files come straight from Sony. Its server has no HTTPS, so the browser may ask you to confirm the downloads. This site hosts no firmware.', 'Os arquivos vêm direto da Sony. O servidor dela não tem HTTPS, então o navegador pode pedir que você confirme os downloads. Este site não hospeda firmware.'),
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
      both('LEGO The Hobbit (PCSB00503) reached its first level, mostly at 30 frames per second, in development builds. God of War Collection and Bullet Girls 2 need code newer than this package.', 'LEGO The Hobbit (PCSB00503) chegou à primeira fase, quase sempre a 30 quadros por segundo, em builds de desenvolvimento. God of War Collection e Bullet Girls 2 precisam de um código mais novo que este pacote.'),
      both('Other games may stop and show the reason. Trophies, Parental Controls, Content Manager and game manuals open, but the Browser and the Notifications page stop.', 'Outros jogos podem parar e mostrar o motivo. Troféus, Controle dos Pais, Gerenciador de Conteúdo e manuais dos jogos abrem, mas o Browser e a página de Notificações param.'),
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
    audience: 'users',
    platform: both('Windows x64', 'Windows x64'),
    requirements: [
      both('Windows x64 and a Vulkan graphics card that supports direct host memory import. Tests used an RTX 4070.', 'Windows x64 e uma placa de vídeo Vulkan que aceite a importação direta de memória do host. Os testes usaram uma RTX 4070.'),
      both('Internet for the first preparation. Python and the graphics shaders are included.', 'Internet na primeira preparação. O Python e os shaders gráficos já vêm incluídos.'),
      both('Your own cartridge images (.z64, .v64 or .n64). The 1,984-byte PIF dump of your own NTSC console is optional.', 'Suas próprias imagens de cartucho (.z64, .v64 ou .n64). A PIF de 1.984 bytes extraída do seu próprio console NTSC é opcional.'),
    ],
    steps: [
      {
        title: both('Download and open the launcher', 'Baixe e abra o launcher'),
        body: both('Extract the package to a folder where you can write and open n64-launcher.exe.', 'Extraia o pacote numa pasta em que você possa gravar e abra o n64-launcher.exe.'),
      },
      {
        title: both('Add your games', 'Adicione seus jogos'),
        body: both('Choose Add games and pick your cartridge files or a folder. They stay where they are. If you have a PIF dump, add it under Firmware.', 'Escolha Adicionar jogos e selecione os arquivos de cartucho ou uma pasta. Eles ficam onde estão. Se você tiver a PIF, adicione em Firmware.'),
      },
      {
        title: both('Prepare', 'Prepare'),
        body: both('The first preparation downloads the tools that are missing and asks before it installs Microsoft’s C++ components. It can take more than ten minutes.', 'A primeira preparação baixa as ferramentas que faltarem e pergunta antes de instalar os componentes C++ da Microsoft. Pode levar mais de dez minutos.'),
      },
      {
        title: both('Play', 'Jogue'),
        body: both('Choose Play. If the game reaches code that was not prepared, the session stops: prepare it again and restart. Close the window to end and keep the save.', 'Escolha Jogar. Se o jogo chegar a um código que não foi preparado, a sessão para: prepare de novo e reinicie. Feche a janela para encerrar e manter o save.'),
      },
    ],
    extra: {
      title: both('Keyboard', 'Teclado'),
      rows: [
        { key: '← ↑ ↓ →', value: both('Stick', 'Analógico') },
        { key: 'Z / X', value: both('A / B', 'A / B') },
        { key: 'Space / Enter', value: both('Z / Start', 'Z / Start') },
        { key: 'Q / E', value: both('L / R', 'L / R') },
        { key: 'W A S D', value: both('D-pad', 'Direcional') },
        { key: 'I J K L', value: both('C buttons', 'Botões C') },
      ],
    },
    expect: [
      both('In development builds, Ocarina of Time (CZLE revision 2) and Star Fox 64 reached gameplay, and Super Mario 64 and Turok 3 reached their first screens or levels, all with scripted input. Other cartridges may stop.', 'Em builds de desenvolvimento, Ocarina of Time (CZLE revisão 2) e Star Fox 64 chegaram ao gameplay, e Super Mario 64 e Turok 3 chegaram às primeiras telas ou fases, todos com entrada roteirizada. Outros cartuchos podem parar.'),
      both('Ocarina of Time and Star Fox 64 ran at full speed on an idle Ryzen 7 5700X3D with an RTX 4070. Other programs using the processor can slow the game.', 'Ocarina of Time e Star Fox 64 rodaram em velocidade total num Ryzen 7 5700X3D ocioso com uma RTX 4070. Outros programas usando o processador podem deixar o jogo lento.'),
      both('The library, preparations and saves are in the package’s .local folder. Keep it when you change versions.', 'A biblioteca, as preparações e os saves ficam na pasta .local do pacote. Mantenha essa pasta ao trocar de versão.'),
    ],
    docs: [
      { label: both('Windows package (README)', 'Pacote para Windows (README)'), path: '#windows-package' },
      { label: both('Project status', 'Status do projeto'), path: 'blob/main/STATUS.md' },
      { label: both('Build from source (README)', 'Compilar a partir do código (README)'), path: '#build-from-source' },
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
        body: both('Get the package for your system from Releases, extract all of it to a folder of your own and open ps1-native. The programs are not signed: SmartScreen may ask before the first start, and Windows 11 with Smart App Control turned on blocks them. On macOS, follow the security prompts. If Apple’s command line tools are missing, the launcher requests them during the first preparation.', 'Baixe em Releases o pacote do seu sistema, extraia tudo numa pasta sua e abra o ps1-native. Os programas não são assinados: o SmartScreen pode perguntar antes da primeira abertura, e o Windows 11 com o Controle Inteligente de Aplicativos ligado bloqueia os programas. No macOS, siga os avisos de segurança. Se faltarem as ferramentas de linha de comando da Apple, o launcher as solicita na primeira preparação.'),
      },
      {
        title: both('Add your BIOS', 'Adicione sua BIOS'),
        body: both('Choose Add BIOS and pick your firmware file. Then choose Prepare the console, which takes about a minute, once.', 'Escolha Adicionar BIOS e selecione o arquivo de firmware. Depois escolha Preparar o console, o que leva cerca de um minuto, uma única vez.'),
        note: both('There is no official download of this file. It has to come from your own console.', 'Não existe download oficial desse arquivo. Ele precisa vir do seu próprio console.'),
      },
      {
        title: both('Add and prepare a game', 'Adicione e prepare um jogo'),
        body: both('Choose Add game and pick its CUE sheet, or drop the game’s folder on the window. Prepare it once, which takes one to two minutes, then choose Play. No internet is used on Windows and Linux.', 'Escolha Adicionar jogo e selecione o arquivo CUE, ou solte a pasta do jogo na janela. Prepare uma única vez, o que leva de um a dois minutos, e escolha Jogar. No Windows e no Linux, nada disso usa a internet.'),
      },
      {
        title: both('Choose the picture (optional)', 'Escolha a imagem (opcional)'),
        body: both('Fidelity is the original picture and the default. In the settings, Enhanced draws at up to 16 times the resolution, with smooth textures and edges, and offers widescreen and 60 or 120 FPS. The tube television effect imitates a composite or RGB cable.', 'Fidelity é a imagem original e o padrão. Nos ajustes, Enhanced desenha a até 16 vezes a resolução, com texturas e bordas suaves, e oferece widescreen e 60 ou 120 FPS. O efeito de TV de tubo imita um cabo composto ou RGB.'),
      },
    ],
    expect: [
      both('Crash Bandicoot, Tetris Plus, Stuart Little 2 and Driver 2 (US) reached their first levels. Other games may stop with a message, mainly those that compress their code.', 'Crash Bandicoot, Tetris Plus, Stuart Little 2 e Driver 2 (EUA) chegaram às primeiras fases. Outros jogos podem parar com uma mensagem, principalmente os que comprimem o código.'),
      both('The first gamepad shares controller 1 with the keyboard, and a second one is controller 2. Both are DualShocks. The sticks start off, as on the original: many games turn them on, and F3 does it for the others.', 'O primeiro gamepad divide o controle 1 com o teclado, e um segundo é o controle 2. Os dois são DualShock. Os analógicos começam desligados, como no original: muitos jogos ligam sozinhos, e o F3 liga nos outros.'),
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
        { key: 'F3', value: both('Analog sticks on or off', 'Ligar ou desligar os analógicos') },
        { key: 'F4', value: both('Smooth edges in Enhanced', 'Bordas suaves na Enhanced') },
        { key: 'F5', value: both('Widescreen in Enhanced', 'Widescreen na Enhanced') },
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
    audience: 'users',
    platform: both('Windows x64 · command line, with no graphical launcher', 'Windows x64 · linha de comando, sem launcher gráfico'),
    requirements: [
      both('Windows x64. The translator, Python and the compiler are included.', 'Windows x64. O tradutor, o Python e o compilador já vêm incluídos.'),
      both('Microsoft C++ Build Tools. If they are missing, the first preparation asks permission to open the official installer.', 'Microsoft C++ Build Tools. Se faltarem, a primeira preparação pede permissão para abrir o instalador oficial.'),
      both('Your own disc as an uncompressed XDVDFS image, or an extracted game or dashboard with its XBE file. Use only files you trust, because preparation runs parts of them.', 'Seu próprio disco em imagem XDVDFS sem compressão, ou um jogo ou uma dashboard extraídos, com o arquivo XBE. Use só arquivos em que você confia, porque a preparação executa partes deles.'),
    ],
    steps: [
      {
        title: both('Download, extract and check the tools', 'Baixe, extraia e confira as ferramentas'),
        body: both('Extract the whole ZIP and open xbox-native.exe. A command window opens. Type check to see that everything is in place, or exit to close.', 'Extraia o ZIP inteiro e abra o xbox-native.exe. Uma janela de comandos abre. Digite check para ver se está tudo no lugar, ou exit para fechar.'),
        code: [{ label: 'xbox-native', text: 'check' }],
      },
      {
        title: both('Look at your file', 'Veja o seu arquivo'),
        body: both('inspect shows the title, version and region. Put paths that contain spaces in double quotes.', 'O inspect mostra título, versão e região. Coloque entre aspas duplas os caminhos que têm espaços.'),
        code: [{ label: 'xbox-native', text: 'inspect "C:\\Xbox\\game.iso"' }],
      },
      {
        title: both('Prepare', 'Prepare'),
        body: both('Give the XBE or disc image and a new output folder.', 'Informe o XBE ou a imagem de disco e uma pasta de saída nova.'),
        code: [{ label: 'xbox-native', text: 'prepare "C:\\Xbox\\game.iso" "C:\\Xbox\\prepared"' }],
      },
      {
        title: both('Run', 'Rode'),
        body: both('Start the session folder that preparation created.', 'Inicie a pasta session criada pela preparação.'),
        code: [{ label: 'xbox-native', text: 'run "C:\\Xbox\\prepared\\session"' }],
      },
    ],
    expect: [
      both('With the code of this preview, some dashboard versions reached their menus below real time, and a game stopped at its opening 3D scene. The faster results on the project page come from newer code.', 'Com o código desta prévia, algumas versões da dashboard chegaram aos menus abaixo do tempo real, e um jogo parou na cena 3D de abertura. Os resultados mais rápidos da página do projeto são de um código mais novo.'),
      both('Starting a game from the dashboard and returning to it needs code newer than this preview.', 'Iniciar um jogo pela dashboard e voltar para ela exige um código mais novo que esta prévia.'),
      both('Your original files are not changed.', 'Os seus arquivos originais não são alterados.'),
    ],
    docs: [
      { label: both('Development status', 'Estado do projeto'), path: 'blob/main/STATUS.md' },
      { label: both('Build from source (README)', 'Compilar a partir do código (README)'), path: '#build-from-source' },
    ],
  },
  {
    slug: 'nes-native',
    audience: 'developers',
    platform: both('Windows x64 (Linux, macOS and ARM64 only compile in CI)', 'Windows x64 (Linux, macOS e ARM64 só compilam na CI)'),
    requirements: [
      both('Git, Python 3.12 or later, Ninja and curl. The scripts download CMake 4.5.2, Qt 6.12.1 and, on Windows, the LLVM compiler.', 'Git, Python 3.12 ou mais novo, Ninja e curl. Os scripts baixam o CMake 4.5.2, o Qt 6.12.1 e, no Windows, o compilador LLVM.'),
      both('On Windows, Visual Studio Build Tools with the C++ and CMake tools. On Linux and macOS, a C++20 compiler, bsdtar and SDL 3.2 or later.', 'No Windows, o Visual Studio Build Tools com as ferramentas de C++ e de CMake. No Linux e no macOS, um compilador C++20, o bsdtar e o SDL 3.2 ou mais novo.'),
      both('Your own cartridges as .nes or disks as .fds. Disks also need your own disksys.rom BIOS.', 'Seus próprios cartuchos em .nes ou discos em .fds. Discos também precisam da sua própria BIOS disksys.rom.'),
    ],
    steps: [
      ...sourceSteps('nes-native', { submodules: true }),
      {
        title: both('Add your files', 'Adicione seus arquivos'),
        body: both('Put games in content/games/ and, for disks, the BIOS at content/firmware/fds/disksys.rom. They enter the library when you first open the launcher.', 'Coloque os jogos em content/games/ e, para usar discos, a BIOS em content/firmware/fds/disksys.rom. Eles entram na biblioteca quando você abre o launcher pela primeira vez.'),
        note: both('Cartridges need no BIOS. There is no official download of the disk system BIOS. It has to come from your own console.', 'Cartuchos não precisam de BIOS. Não existe download oficial da BIOS do sistema de disco. Ela precisa vir do seu próprio console.'),
      },
      {
        title: both('Play', 'Jogue'),
        body: both('Open nes-native in the stage/bin folder, inside the source folder. Select a game and then Play. The first use prepares it. If the session stops at code that was not prepared, choose Play again.', 'Abra o nes-native na pasta stage/bin, dentro da pasta do código. Escolha um jogo e clique em Jogar. O primeiro uso prepara o jogo. Se a sessão parar em um código que não foi preparado, clique em Jogar de novo.'),
      },
    ],
    expect: [
      both('The first stages of Donkey Kong and Kirby’s Adventure run with sound and controls. No game has been played to its end.', 'As primeiras fases de Donkey Kong e Kirby’s Adventure rodam com som e controles. Nenhum jogo foi jogado até o fim.'),
      both('Commercial disks are not verified yet. Files with a trainer, Vs. System and PlayChoice-10 are refused.', 'Discos comerciais ainda não foram verificados. Arquivos com trainer, Vs. System e PlayChoice-10 são recusados.'),
      both('Your files are only read. Saves stay in .local/state/.', 'Os seus arquivos são apenas lidos. Os saves ficam em .local/state/.'),
    ],
    extra: {
      title: both('Default keyboard', 'Teclado padrão'),
      rows: [
        { key: '← ↑ ↓ →', value: both('D-pad', 'Direcional') },
        { key: 'X / Z', value: both('A / B', 'A / B') },
        { key: 'Enter / Shift', value: both('Start / Select', 'Start / Select') },
        { key: 'F1', value: both('Reset', 'Reset') },
        { key: 'F2', value: both('Change disk side', 'Trocar o lado do disco') },
        { key: 'Esc', value: both('Quit', 'Sair') },
      ],
    },
    docs: [
      { label: both('Development status', 'Estado do projeto'), path: 'blob/main/STATUS.md' },
      { label: both('Build from source (README)', 'Compilar a partir do código (README)'), path: '#build-from-source' },
    ],
  },
  {
    slug: 'dreamcast-native',
    audience: 'developers',
    platform: both('Windows x64 (Linux, macOS and ARM64 were only tested in CI, without games)', 'Windows x64 (Linux, macOS e ARM64 só foram testados na CI, sem jogos)'),
    requirements: [
      both('Git, Python 3.12 or later and curl. The scripts download CMake 4.5.2 and Qt 6.12.1, and the first preparation downloads LLVM.', 'Git, Python 3.12 ou mais novo e curl. Os scripts baixam o CMake 4.5.2 e o Qt 6.12.1, e a primeira preparação baixa o LLVM.'),
      both('On Windows, Visual Studio with the C++ desktop tools and the Windows SDK. On Linux and macOS, a C++20 compiler and bsdtar.', 'No Windows, o Visual Studio com as ferramentas de C++ para desktop e o Windows SDK. No Linux e no macOS, um compilador C++20 e o bsdtar.'),
      both('dc_boot.bin and dc_flash.bin from your own console.', 'O dc_boot.bin e o dc_flash.bin do seu próprio console.'),
      both('Your own disc as .gdi or .cue, in one folder with its original track names. A CUE needs density markers and one 2352-byte-sector BIN file per track.', 'Seu próprio disco em .gdi ou .cue, numa pasta com os nomes originais das faixas. Um CUE precisa de marcadores de densidade e de um arquivo BIN de setores de 2352 bytes por faixa.'),
    ],
    steps: [
      ...sourceSteps('dreamcast-native'),
      {
        title: both('Add your files', 'Adicione seus arquivos'),
        body: both('Put dc_boot.bin in content/firmware/boot/, dc_flash.bin in content/firmware/flash/ and each disc in its own folder inside content/games/. They enter the library when you first open the launcher.', 'Coloque o dc_boot.bin em content/firmware/boot/, o dc_flash.bin em content/firmware/flash/ e cada disco numa pasta própria dentro de content/games/. Eles entram na biblioteca quando você abre o launcher pela primeira vez.'),
        note: both('There is no official download of the Dreamcast BIOS. Both files have to come from your own console.', 'Não existe download oficial da BIOS do Dreamcast. Os dois arquivos precisam vir do seu próprio console.'),
      },
      {
        title: both('Play', 'Jogue'),
        body: both('Open dreamcast-native in the stage/bin folder, inside the source folder, select a disc and then Play. You can also start the system menu without a disc. The first preparation takes some minutes. If the session ends with a notice about missing code, start it again.', 'Abra o dreamcast-native na pasta stage/bin, dentro da pasta do código, escolha um disco e clique em Jogar. Também dá para abrir o menu do sistema sem disco. A primeira preparação leva alguns minutos. Se a sessão terminar com um aviso de código que falta, abra de novo.'),
      },
    ],
    expect: [
      both('The original system and Rayman 2 run. No other game was tested, and none was played to its end.', 'O sistema original e Rayman 2 rodam. Nenhum outro jogo foi testado, e nenhum foi jogado até o fim.'),
      both('Your files are only read. The clock, settings and VMU saves stay in .local/state/.', 'Os seus arquivos são apenas lidos. O relógio, os ajustes e os saves do VMU ficam em .local/state/.'),
    ],
    extra: {
      title: both('Default keyboard', 'Teclado padrão'),
      rows: [
        { key: '← ↑ ↓ →', value: both('D-pad', 'Direcional') },
        { key: 'I J K L', value: both('Analog stick', 'Analógico') },
        { key: 'Z X A S', value: both('A B X Y', 'A B X Y') },
        { key: 'Q / W', value: both('Triggers', 'Gatilhos') },
        { key: 'Enter', value: both('Start', 'Start') },
        { key: 'F11', value: both('Full screen', 'Tela cheia') },
        { key: 'Pause', value: both('Pause', 'Pausar') },
        { key: 'Esc', value: both('End the session', 'Encerrar a sessão') },
      ],
    },
    docs: [
      { label: both('Development status', 'Estado do projeto'), path: 'blob/main/STATUS.md' },
      { label: both('Build from source (README)', 'Compilar a partir do código (README)'), path: '#build-from-source' },
    ],
  },
  fileCheckGuide(
    'neogeo-native',
    both('Your own cartridge as a NeoSD .neo file, or as separate .rom chips that share the same name prefix, such as demo_p1.rom.', 'Seu próprio cartucho em arquivo .neo do NeoSD, ou em chips .rom separados com o mesmo prefixo no nome, como demo_p1.rom.'),
    '.neo / .rom',
    both('No BIOS is needed to check a cartridge. There is no official download of the Neo Geo BIOS: when the project starts using it, it has to come from your own console.', 'Verificar um cartucho não precisa de BIOS. Não existe download oficial da BIOS do Neo Geo: quando o projeto passar a usá-la, ela precisa vir do seu próprio console.'),
  ),
  fileCheckGuide(
    'switch-native',
    both('Your own files from an original Nintendo Switch: .nro, .nso, .nsp or .xci.', 'Seus próprios arquivos de um Nintendo Switch original: .nro, .nso, .nsp ou .xci.'),
    '.nro / .nso / .nsp / .xci',
    both('No firmware or keys are needed. The check reads only the outer structure and does not confirm that a package holds a game.', 'Não precisa de firmware nem de chaves. A verificação lê só a estrutura externa e não confirma que um pacote contém um jogo.'),
    true,
  ),
];
