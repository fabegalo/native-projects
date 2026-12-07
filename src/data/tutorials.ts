/**
 * Getting-started tutorials. Every step and command comes from the project's
 * own README on `main` (reviewed 7 Dec 2026). Do not add steps, platforms or
 * expectations the repositories do not document.
 */
import type { L, Slug } from './projects';

export interface Code {
  /** Short label shown above the block (shell / platform). */
  label: string;
  text: string;
}
export interface Step {
  title: L;
  body: L;
  code?: Code[];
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
      both('Dashboard 17559 files and games that you legally own and are authorized to use. The package contains no Xbox content.', 'Arquivos da Dashboard 17559 e jogos que você possui legalmente e tem autorização para usar. O pacote não contém nenhum conteúdo do Xbox.'),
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
        title: both('Import your dashboard and games', 'Importe sua dashboard e seus jogos'),
        body: both('Add the dashboard files and the games you are authorized to use — a file or an extracted folder. The app identifies each item by its hash and reports what is missing or unsupported.', 'Adicione os arquivos da dashboard e os jogos que você tem autorização para usar — um arquivo ou uma pasta extraída. O app identifica cada item pelo hash e informa o que está faltando ou não é suportado.'),
      },
      {
        title: both('Prepare', 'Prepare'),
        body: both('Prepare the dashboard and the games you want to try. This recompiles their code locally and can take several minutes per item the first time; later preparations reuse the downloaded tools.', 'Prepare a dashboard e os jogos que você quer testar. Isso recompila o código localmente e pode levar vários minutos por item na primeira vez; as preparações seguintes reaproveitam as ferramentas baixadas.'),
      },
      {
        title: both('Start the original dashboard', 'Inicie a dashboard original'),
        body: both('Start the Xbox 360 dashboard from the launcher, open My Games and launch a prepared game. Games are launched from the original dashboard — the launcher does not replace it.', 'Inicie a dashboard do Xbox 360 pelo launcher, abra My Games e inicie um jogo preparado. Os jogos são iniciados pela dashboard original — o launcher não a substitui.'),
      },
    ],
    expect: [
      both('Imported or prepared does not mean a game will run. Check the exact title and version in the compatibility matrix; no game is certified as playable yet.', 'Importado ou preparado não significa que um jogo vai rodar. Confira o título e a versão exatos na matriz de compatibilidade; nenhum jogo é certificado como jogável ainda.'),
      both('Updates: the launcher checks the public GitHub releases and offers newer stable versions, keeping profiles, saves and imported content. To update by hand, back up data/ and extract into a new folder. Prepared titles may need to be prepared again after an SDK or runtime change.', 'Atualizações: o launcher consulta as releases públicas do GitHub e oferece versões estáveis mais novas, mantendo perfis, saves e conteúdo importado. Para atualizar manualmente, faça backup de data/ e extraia em uma pasta nova. Títulos preparados podem precisar ser preparados de novo após mudanças no SDK ou no runtime.'),
      both('Storage and backups: the Storage page measures space by category and offers confirmed cleanup; Back up user data creates a SHA-256-verified copy of profiles, saves and content that Import backup can restore on another PC.', 'Armazenamento e backups: a página Storage mede o espaço por categoria e oferece limpeza com confirmação; Back up user data cria uma cópia verificada por SHA-256 de perfis, saves e conteúdo, que o Import backup restaura em outro PC.'),
      both('First use on a clean Windows install is not yet verified.', 'O primeiro uso em uma instalação limpa do Windows ainda não foi verificado.'),
      both('Deep folders with Unicode names work on Windows. A network share, or a file system without junctions, can import but not prepare titles.', 'Pastas profundas com nomes Unicode funcionam no Windows. Um compartilhamento de rede, ou um sistema de arquivos sem junctions, consegue importar, mas não preparar títulos.'),
    ],
    docs: [
      { label: both('Download section of the README', 'Seção de download do README'), path: '#download' },
      { label: both('Compatibility matrix', 'Matriz de compatibilidade'), path: 'blob/main/docs/compatibility.md' },
      { label: both('Content layout', 'Organização do conteúdo'), path: 'blob/main/docs/guides/content-layout.md' },
      { label: both('Build guide (developers)', 'Guia de build (desenvolvedores)'), path: 'blob/main/docs/guides/BUILDING.md' },
    ],
  },

  {
    slug: 'ps2-native',
    audience: 'developers',
    platform: both('Build from source · games demonstrated on Windows x64', 'Compilação a partir do código · jogos demonstrados no Windows x64'),
    requirements: [
      both('CMake 3.21+, a C++20 compiler and Ninja (or another supported native build generator). No mandatory external SDK or AVX requirement.', 'CMake 3.21+, um compilador C++20 e Ninja (ou outro gerador de build nativo suportado). Nenhum SDK externo ou AVX obrigatório.'),
      both('PowerShell (pwsh) to apply the versioned PS2Recomp patches; Qt 6.4+ if you want the desktop launcher.', 'PowerShell (pwsh) para aplicar os patches versionados do PS2Recomp; Qt 6.4+ se quiser o launcher de desktop.'),
      both('Your own BIOS (ROM0), optional NVM dump and legally obtained discs. Nothing proprietary is provided — keep it local and never commit it.', 'Sua própria BIOS (ROM0), dump de NVM opcional e discos obtidos legalmente. Nada proprietário é fornecido — mantenha tudo local e nunca faça commit.'),
    ],
    steps: [
      {
        title: both('Clone and prepare PS2Recomp', 'Clone e prepare o PS2Recomp'),
        body: both('Fetch the pinned PS2Recomp submodule and apply the authenticated patches (idempotent; -Check verifies, -Revert restores the pin).', 'Baixe o submódulo PS2Recomp fixado e aplique os patches autenticados (idempotente; -Check verifica, -Revert restaura o pin).'),
        code: [
          {
            label: 'shell',
            text: 'git clone https://github.com/fabegalo/ps2-native.git\ncd ps2-native\ngit submodule update --init external/ps2recomp\npwsh scripts/apply-sdk-patches.ps1',
          },
        ],
      },
      {
        title: both('Build and test', 'Compile e teste'),
        body: both('Release without LTCG avoids very long MSVC links for large games, and PS2N_PARALLEL_GS enables the paraLLEl-GS renderer. With the Visual Studio generator, pass --config Release when building and testing.', 'Release sem LTCG evita links muito longos do MSVC em jogos grandes, e PS2N_PARALLEL_GS ativa o renderizador paraLLEl-GS. Com o gerador do Visual Studio, passe --config Release ao compilar e testar.'),
        code: [
          {
            label: 'shell',
            text: 'cmake -S . -B out/build -G Ninja -DCMAKE_BUILD_TYPE=Release -DPS2X_RELEASE_LTCG=OFF -DPS2N_PARALLEL_GS=ON\ncmake --build out/build --parallel\nctest --test-dir out/build --output-on-failure',
          },
        ],
      },
      {
        title: both('Select your console firmware', 'Selecione o firmware do console'),
        body: both('Point games at your ROM0, the matching console profile and its NVM — or use --virtual-nvm for a persistent virtual EEPROM on a supported, verified profile. A BIOS/NVM match is verified, never inferred from file names.', 'Aponte os jogos para o seu ROM0, o perfil de console correspondente e a NVM — ou use --virtual-nvm para uma EEPROM virtual persistente em um perfil suportado e verificado. A correspondência BIOS/NVM é verificada, nunca deduzida pelo nome do arquivo.'),
        code: [{ label: 'shell', text: './out/build/ps2n use-bios <ROM0> <console-profile> <NVM|--virtual-nvm>' }],
      },
      {
        title: both('Play a disc', 'Jogue um disco'),
        body: both('play extracts a legally obtained disc, recompiles it with PS2Recomp, builds and runs it. Each prepared game is kept under out/build/games/<id>; code found at runtime is added and recompiled automatically. The first preparation takes several minutes.', 'O play extrai um disco obtido legalmente, recompila com o PS2Recomp, compila e executa. Cada jogo preparado fica em out/build/games/<id>; código encontrado durante a execução é adicionado e recompilado automaticamente. A primeira preparação leva vários minutos.'),
        code: [{ label: 'shell', text: './out/build/ps2n play your-disc.cue' }],
      },
      {
        title: both('Optional: the desktop launcher', 'Opcional: o launcher de desktop'),
        body: both('Configure with Qt 6.4+ on CMAKE_PREFIX_PATH and -DPS2N_LAUNCHER=ON, then build ps2-native. Import a BIOS, choose its profile under BIOS → Console & NVM, then select Enter PS2 Browser or a disc’s Play action. Missing covers are fetched by disc serial and cached offline.', 'Configure com o Qt 6.4+ no CMAKE_PREFIX_PATH e -DPS2N_LAUNCHER=ON e compile o ps2-native. Importe uma BIOS, escolha o perfil em BIOS → Console & NVM e selecione Enter PS2 Browser ou a ação Play de um disco. Capas ausentes são buscadas pelo serial do disco e ficam em cache offline.'),
        code: [{ label: 'shell', text: 'cmake -S . -B out/build -G Ninja -DCMAKE_BUILD_TYPE=Release -DPS2N_LAUNCHER=ON -DCMAKE_PREFIX_PATH=<path-to-Qt6>\ncmake --build out/build --target ps2-native' }],
      },
    ],
    expect: [
      both('God of War, Shadow of the Colossus and Super Bust-A-Move run with picture, sound and controller input on Windows x64. Compatibility with other games is narrow and speed varies by scene.', 'God of War, Shadow of the Colossus e Super Bust-A-Move rodam com imagem, som e controle no Windows x64. A compatibilidade com outros jogos é restrita e a velocidade varia por cena.'),
      both('CI builds and tests six targets (Windows, Linux and macOS on x64 and ARM64), but builds there are not evidence that real PS2 games work on those hosts.', 'A CI compila e testa seis alvos (Windows, Linux e macOS em x64 e ARM64), mas builds nesses sistemas não são evidência de que jogos reais de PS2 funcionem neles.'),
      both('Browser boot and navigation must be validated for each firmware revision.', 'O boot e a navegação do Browser precisam ser validados para cada revisão de firmware.'),
      both('Memory cards live in console/mc0 and console/mc1 under PS2N_DATA_DIR (override with PS2N_CONSOLE_STATE_ROOT); VIF1/VU1 and GS run on their own thread by default (PS2N_VU1_THREAD=0 for synchronous diagnostics).', 'Os memory cards ficam em console/mc0 e console/mc1 dentro de PS2N_DATA_DIR (altere com PS2N_CONSOLE_STATE_ROOT); VIF1/VU1 e GS rodam em thread própria por padrão (PS2N_VU1_THREAD=0 para diagnóstico síncrono).'),
    ],
    docs: [
      { label: both('Build and test (README)', 'Build e testes (README)'), path: '#build-and-test' },
      { label: both('Launcher', 'Launcher'), path: 'blob/main/docs/LAUNCHER.md' },
      { label: both('Project status', 'Status do projeto'), path: 'blob/main/STATUS.md' },
      { label: both('Contributing', 'Como contribuir'), path: 'blob/main/CONTRIBUTING.md' },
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
    audience: 'developers',
    platform: both('Build from source · gameplay demonstrated on Windows x64', 'Compilação a partir do código · gameplay demonstrado no Windows x64'),
    requirements: [
      both('Git, CMake 3.25+, Ninja, Python 3.11+ and Clang with C++20. Linux and macOS also need SDL2 development files.', 'Git, CMake 3.25+, Ninja, Python 3.11+ e Clang com C++20. Linux e macOS também precisam dos arquivos de desenvolvimento do SDL2.'),
      both('Windows: an x64 developer prompt with clang-cl, MSVC headers/libraries and the Windows SDK.', 'Windows: um prompt de desenvolvedor x64 com clang-cl, headers/bibliotecas do MSVC e o Windows SDK.'),
      both('Your own firmware (PS3UPDAT.PUP) and games. Nothing proprietary is provided.', 'Seu próprio firmware (PS3UPDAT.PUP) e seus jogos. Nada proprietário é fornecido.'),
    ],
    steps: [
      {
        title: both('Clone with submodules', 'Clone com os submódulos'),
        body: both('ps3recomp is pinned as a submodule; CMake verifies the pin and applies the locked patches. In an existing checkout run git submodule update --init.', 'O ps3recomp é fixado como submódulo; o CMake verifica o pin e aplica os patches travados. Em um checkout existente, execute git submodule update --init.'),
        code: [{ label: 'shell', text: 'git clone --recurse-submodules https://github.com/fabegalo/ps3-native.git\ncd ps3-native' }],
      },
      {
        title: both('Build and test', 'Compile e teste'),
        body: both('The launcher currently runs from the source tree.', 'O launcher roda atualmente a partir da árvore do código-fonte.'),
        code: [
          {
            label: 'Linux / macOS',
            text: 'cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_C_COMPILER=clang -DCMAKE_CXX_COMPILER=clang++\ncmake --build build --parallel 3\nctest --test-dir build --output-on-failure',
          },
          {
            label: 'Windows · PowerShell',
            text: 'cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_C_COMPILER=clang-cl -DCMAKE_CXX_COMPILER=clang-cl\ncmake --build build --parallel 3\nctest --test-dir build --output-on-failure',
          },
        ],
      },
      {
        title: both('Place your content', 'Organize seu conteúdo'),
        body: both('Keep firmware and games locally, for example as below. Both directories are ignored by Git; originals can also stay on another drive.', 'Mantenha firmware e jogos localmente, por exemplo como abaixo. Os dois diretórios são ignorados pelo Git; os originais também podem ficar em outro disco.'),
        code: [{ label: 'layout', text: 'firmware/PS3UPDAT.PUP\ncontent/games/<title>/PS3_GAME/' }],
      },
      {
        title: both('Inspect and import', 'Inspecione e importe'),
        body: both('inspect inventories content; import records it in the local catalog, referencing existing paths without copying game trees.', 'O inspect faz o inventário do conteúdo; o import o registra no catálogo local, referenciando os caminhos existentes sem copiar as árvores dos jogos.'),
        code: [{ label: 'shell', text: 'python src/ps3native/cli.py inspect "content/games/<title>/PS3_GAME"\npython src/ps3native/cli.py import "firmware/PS3UPDAT.PUP"' }],
      },
      {
        title: both('Prepare and run', 'Prepare e execute'),
        body: both('prepare generates AOT artifacts; run requires a compiled native module bound to the exact input hashes, and games also need their original firmware dependencies prepared locally. prepare --bind-native --dev-flash <extracted-firmware-directory> binds the firmware files by hash and mounts them read-only at /dev_flash.', 'O prepare gera os artefatos AOT; o run exige um módulo nativo compilado vinculado aos hashes exatos das entradas, e os jogos também precisam das dependências originais de firmware preparadas localmente. prepare --bind-native --dev-flash <diretório-do-firmware-extraído> vincula os arquivos do firmware por hash e os monta somente leitura em /dev_flash.'),
        code: [{ label: 'shell', text: 'python src/ps3native/cli.py prepare --help\npython src/ps3native/cli.py run --help' }],
      },
    ],
    expect: [
      both('Gameplay has been demonstrated locally in Angry Birds Trilogy (Classic 1-1 completed, 1-2 loaded). Other titles are at menu, intro or boot stages.', 'O gameplay foi demonstrado localmente em Angry Birds Trilogy (Classic 1-1 concluída, 1-2 carregada). Outros títulos estão em fases de menu, intro ou boot.'),
      both('Importing a game or generating code alone does not make it runnable; unsupported operations stop explicitly. The system command does not yet launch a complete XMB.', 'Importar um jogo ou gerar código não o torna executável por si só; operações não suportadas param explicitamente. O comando system ainda não inicia um XMB completo.'),
      both('There is no packaged end-user release. Never put games, firmware, keys or generated code in Git.', 'Não há release empacotada para usuários finais. Nunca coloque jogos, firmware, chaves ou código gerado no Git.'),
    ],
    docs: [
      { label: both('Build and check (README)', 'Build e verificação (README)'), path: '#build-and-check' },
      { label: both('Command contracts', 'Contratos de comandos'), path: '#command-contracts' },
      { label: both('Third-party notices', 'Avisos de terceiros'), path: 'blob/main/THIRD_PARTY_NOTICES.md' },
    ],
  },
  {
    slug: 'megadrive-native',
    audience: 'developers',
    platform: both('Build from source · Windows x64', 'Compilação a partir do código · Windows x64'),
    requirements: [
      both('Git, CMake 3.24+, Clang with C++20 support and Python 3.10+, plus the Windows SDK/MSVC libraries. Use an x64 C++ developer shell with Clang, CMake and Ninja on PATH; nothing is installed automatically.', 'Git, CMake 3.24+, Clang com suporte a C++20 e Python 3.10+, além das bibliotecas do Windows SDK/MSVC. Use um shell de desenvolvedor C++ x64 com Clang, CMake e Ninja no PATH; nada é instalado automaticamente.'),
      both('Your own raw cartridge dump (.md, .gen or .bin, 512 bytes to 4 MiB, with a SEGA header). Archives, SMD files, discs and expansion hardware are not supported yet.', 'Seu próprio dump bruto de cartucho (.md, .gen ou .bin, de 512 bytes a 4 MiB, com cabeçalho SEGA). Arquivos compactados, SMD, discos e hardware de expansão ainda não são suportados.'),
    ],
    steps: [
      {
        title: both('Clone and build', 'Clone e compile'),
        body: both('The ares hardware revision is pinned as a submodule.', 'A revisão do hardware do ares é fixada como submódulo.'),
        code: [
          {
            label: 'Windows · PowerShell',
            text: 'git clone --recurse-submodules https://github.com/fabegalo/megadrive-native.git\ncd megadrive-native\ncmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_C_COMPILER=clang-cl -DCMAKE_CXX_COMPILER=clang-cl\ncmake --build build --target mdn-codegen --parallel 4\nctest --test-dir build --output-on-failure',
          },
        ],
      },
      {
        title: both('Place your cartridge', 'Coloque seu cartucho'),
        body: both('Create content/roms/mega-drive/ after cloning and put your dump there. Folders for 32X, Mega-CD discs and BIOS exist for organization only; they do not mean that hardware is supported.', 'Crie content/roms/mega-drive/ depois de clonar e coloque seu dump lá. As pastas para 32X, discos de Mega-CD e BIOS servem só para organização; não significam que esse hardware é suportado.'),
        code: [{ label: 'layout', text: 'content/roms/mega-drive/your-game.md' }],
      },
      {
        title: both('Import and play', 'Importe e jogue'),
        body: both('play prepares the native code and opens the window; close it or press Escape to stop. Keyboard: arrows, Z/X/C = A/B/C, Enter = Start. XInput controller 1 is supported by the Windows adapter.', 'O play prepara o código nativo e abre a janela; feche-a ou pressione Esc para parar. Teclado: setas, Z/X/C = A/B/C, Enter = Start. O controle XInput 1 é suportado pelo adaptador do Windows.'),
        code: [{ label: 'shell', text: 'python scripts/megadrive.py import "content/roms/mega-drive/your-game.md"\npython scripts/megadrive.py play "content/roms/mega-drive/your-game.md"' }],
      },
      {
        title: both('If it stops with AOT_MISS', 'Se parar com AOT_MISS'),
        body: both('Exit code 3 means code was found that was not prepared. The stopped RAM image is saved in .local/discovery/<ROM SHA-256>/; prepare again, then launch again. Use prepare to compile without starting, or --headless --frames 600 for a bounded run.', 'O código de saída 3 indica que foi encontrado código não preparado. A imagem de RAM parada é salva em .local/discovery/<SHA-256 da ROM>/; prepare de novo e inicie outra vez. Use prepare para compilar sem iniciar, ou --headless --frames 600 para uma execução limitada.'),
        code: [{ label: 'shell', text: 'python scripts/megadrive.py prepare "content/roms/mega-drive/your-game.md"\npython scripts/megadrive.py play "content/roms/mega-drive/your-game.md" --headless --frames 600' }],
      },
    ],
    expect: [
      both('Golden Axe (World) (Rev A) is the only title observed running. Other games, a full campaign and physical-hardware fidelity are not certified, and repeated preparation does not guarantee unknown banks or unsupported hardware get resolved.', 'Golden Axe (World) (Rev A) é o único título observado rodando. Outros jogos, campanha completa e fidelidade ao hardware real não são certificados, e preparar de novo não garante resolver bancos desconhecidos ou hardware não suportado.'),
      both('SRAM/EEPROM saves are not persisted yet. Catalog, AOT output and diagnostics (last-frame.ppm, last-audio.wav, session-result.json) stay under the ignored .local/ folder.', 'Saves em SRAM/EEPROM ainda não são persistidos. Catálogo, saída do AOT e diagnósticos (last-frame.ppm, last-audio.wav, session-result.json) ficam na pasta ignorada .local/.'),
      both('No game, BIOS or firmware is distributed, and there is no binary release yet.', 'Nenhum jogo, BIOS ou firmware é distribuído, e ainda não há release binária.'),
    ],
    docs: [
      { label: both('Build and use (README)', 'Build e uso (README)'), path: '#build-and-use' },
      { label: both('Architecture', 'Arquitetura'), path: 'blob/main/docs/architecture.md' },
      { label: both('Third-party notices', 'Avisos de terceiros'), path: 'blob/main/THIRD_PARTY_NOTICES.md' },
    ],
  },
  {
    slug: 'snes-native',
    audience: 'developers',
    platform: both('Build from source · Windows x64', 'Compilação a partir do código · Windows x64'),
    requirements: [
      both('Git, Python 3.10+, CMake 3.24+, Ninja and Clang with C++20 support, plus the MSVC/Windows SDK libraries.', 'Git, Python 3.10+, CMake 3.24+, Ninja e Clang com suporte a C++20, além das bibliotecas do MSVC/Windows SDK.'),
      both('Your own standard cartridge dump (.sfc) without an enhancement chip, and your own 64-byte SPC700 IPL ROM. Nothing is distributed.', 'Seu próprio dump de cartucho padrão (.sfc) sem chip de expansão, e sua própria IPL ROM do SPC700 de 64 bytes. Nada é distribuído.'),
    ],
    steps: [
      {
        title: both('Clone, build and test', 'Clone, compile e teste'),
        body: both('The ares hardware revision is pinned as a submodule.', 'A revisão do hardware do ares é fixada como submódulo.'),
        code: [
          {
            label: 'Windows · PowerShell',
            text: 'git clone --recurse-submodules https://github.com/fabegalo/snes-native.git\ncd snes-native\ncmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release -DCMAKE_C_COMPILER=clang-cl -DCMAKE_CXX_COMPILER=clang-cl\ncmake --build build --parallel 3\nctest --test-dir build --output-on-failure',
          },
        ],
      },
      {
        title: both('Place your files', 'Coloque seus arquivos'),
        body: both('The IPL ROM is required. Folders for Satellaview and Super Game Boy exist for organization only; that hardware is not supported yet.', 'A IPL ROM é obrigatória. As pastas de Satellaview e Super Game Boy servem só para organização; esse hardware ainda não é suportado.'),
        code: [{ label: 'layout', text: 'content/roms/snes/your-game.sfc\ncontent/firmware/spc700/ipl.rom' }],
      },
      {
        title: both('Import, prepare and play', 'Importe, prepare e jogue'),
        body: both('Add --headless --frames 600 for a bounded run without a window.', 'Adicione --headless --frames 600 para uma execução limitada sem janela.'),
        code: [{ label: 'shell', text: 'python scripts/snes.py import "content/roms/snes/your-game.sfc"\npython scripts/snes.py prepare "content/roms/snes/your-game.sfc"\npython scripts/snes.py play "content/roms/snes/your-game.sfc"' }],
      },
      {
        title: both('If it stops with AOT_MISS', 'Se parar com AOT_MISS'),
        body: both('Exit code 3 means an address was reached that was not prepared. Run prepare again, then play again. There is no interpreter or JIT fallback.', 'O código de saída 3 indica que foi atingido um endereço não preparado. Rode prepare de novo e depois play outra vez. Não há fallback para interpretador ou JIT.'),
      },
    ],
    expect: [
      both('Homebrew Gothicvania runs and Super Mario World (USA) boots with output. No commercial game is certified playable, and audio and physical input still need human confirmation.', 'O homebrew Gothicvania roda e Super Mario World (USA) inicia com saída. Nenhum jogo comercial é certificado como jogável, e áudio e entrada física ainda precisam de confirmação humana.'),
      both('Cartridge SRAM is kept in .local/state/<ROM SHA-256>/save.ram; the persistence contract is checked, but in-game saves are not certified. Enhancement chips are not supported.', 'A SRAM do cartucho fica em .local/state/<SHA-256 da ROM>/save.ram; o contrato de persistência é verificado, mas saves dentro do jogo não são certificados. Chips de expansão não são suportados.'),
      both('No game or firmware is distributed, and there is no binary release yet.', 'Nenhum jogo ou firmware é distribuído, e ainda não há release binária.'),
    ],
    extra: {
      title: both('Controls', 'Controles'),
      rows: [
        { key: '← ↑ → ↓', value: both('D-pad', 'Direcional') },
        { key: 'Z / X', value: both('B / A', 'B / A') },
        { key: 'A / S', value: both('Y / X', 'Y / X') },
        { key: 'Q / W', value: both('L / R', 'L / R') },
        { key: 'Shift / Enter', value: both('Select / Start', 'Select / Start') },
        { key: 'F1', value: both('Reset', 'Reset') },
        { key: 'Esc', value: both('Exit', 'Sair') },
      ],
    },
    docs: [
      { label: both('Build and use (README)', 'Build e uso (README)'), path: '#build-and-use' },
      { label: both('Evidence', 'Evidências'), path: 'blob/main/docs/evidence.md' },
      { label: both('Architecture', 'Arquitetura'), path: 'blob/main/docs/architecture.md' },
    ],
  },
];
