# Cante Uma Nova Canção

Aplicativo Android de letras, cifras e reprodução de músicas, mantido com um
catálogo embarcado para continuar útil sem depender de um serviço remoto para
listar o conteúdo.

O código é desenvolvido em repositório público. Configurações privadas,
credenciais, artefatos assinados e dados operacionais não fazem parte do
projeto versionado.

## Estado técnico

- versão: `3.3.50` (`versionCode 50`);
- Expo SDK 54 e React Native 0.81;
- Android `minSdk 24`, `compileSdk 36` e `targetSdk 36`;
- pacote Android e bundle iOS preservados: `br.org.icoc.novacancao`;
- prioridade operacional: Android; compatibilidade básica com iOS é preservada;
- o app usa development build, não Expo Go, para validar integrações nativas.

### Melhorias da versão 3.3.50

- Corrige o fechamento ao voltar do detalhe de uma canção e restaura a
  reprodução e o download pela origem atual no Azure.
- Ajusta listas e controles de mídia em telas largas e na orientação paisagem.
- Renova o ícone com o livro aberto, a folha verde e o sol nascente. A arte
  sazonal aparece durante a abertura.
- Simplifica a página **Mais** e atualiza Termos de Uso e Política de
  Privacidade.

O [histórico de builds](BUILD-HISTORY.md) registra as validações e os
aprendizados do ciclo. O [roadmap](ROADMAP.md) registra o estado da publicação
e as pendências da próxima versão.

## Responsabilidade e projeto

- proprietário e mantenedor atual: **Fábio Souza**;
- site do ecossistema responsável: **https://crania.ia.br**;
- contatos formais de suporte e privacidade permanecem na ficha do aplicativo
  e na política pública;
- interface e desenvolvimento da fase anterior: **Anthony Oliveira** e demais
  colaboradores preservados no histórico do Git.

## Preparação

Requisitos recomendados:

- Node.js 20.19 ou superior;
- npm 10 ou superior;
- JDK 17;
- Android Studio/SDK com API 36;
- `adb` para instalação e diagnóstico em dispositivo ou AVD.

O procedimento e os resultados da preparação local estão em
[Ambiente Android local](docs/android-local-environment.md).

```powershell
npm ci
npm run ci:check
```

### Dependências Android sob demanda

Para manter a estação enxuta, o SDK, o NDK, o CMake, o emulador e as
dependências npm não são considerados parte do código-fonte. O projeto guarda
o lockfile e baixa as versões necessárias quando o ambiente for preparado.

```powershell
.\scripts\android-dependencies.bat initialize
.\scripts\android-dependencies.bat initialize -IncludeAvdImage
.\scripts\android-dependencies.bat finalize
```

`initialize` instala `platform-tools`, API 36, Build Tools 36.0.0, NDK
27.1.12297006 e CMake 3.22.1. A imagem do AVD só é baixada com
`-IncludeAvdImage`. `finalize` remove `node_modules`, `.expo` e a pasta
`android` gerada pelo Expo; artefatos de build são preservados.

As opções `-RemoveAvd`, `-RemoveSdk` e `-RemoveArtifacts` são destrutivas e
devem ser usadas somente quando não houver build ou teste em andamento. O SDK
é resolvido por `ANDROID_HOME`, `ANDROID_SDK_ROOT`, `PATH` ou descoberta local;
nenhum caminho de uma máquina específica é requisito do projeto.

O arquivo `google-services.json` é necessário para os builds Android atuais,
mas contém configuração do ambiente e permanece fora do Git. Keystores, senhas
e credenciais também nunca devem ser versionados.

## Execução e build Android

```powershell
npm start
npm run android
npm run build:android-local:apk
npm run build:android-local:aab
```

O APK é destinado a testes. A publicação na Play Store usa AAB e deve preservar
a chave de assinatura histórica, o package name e um `versionCode` monotônico.
O [roteiro de publicação Android](docs/publicacao-android.md) reúne as
verificações do app e as etapas da Play Console.

### Trocar a arte de abertura

Substitua [abertura.png](src/assets/loading/abertura.png) pela arte da próxima
versão, mantendo o nome do arquivo. Use um PNG RGBA com o desenho principal
centralizado e margem para a máscara do Android. Uma imagem de 1024 × 1024 px
funciona bem para a largura padrão.

Quando a arte pedir outra cor de fundo, ajuste `backgroundColor` na entrada
do plugin `expo-splash-screen` em [app.json](app.json). A largura do desenho
é controlada por `imageWidth`, atualmente 190 dp. Rode
`npm run test:splash-branding` e gere um novo APK para conferir um início a
frio no telefone e no tablet. A arte de abertura é empacotada no Android
durante o build.

O Android reaproveita o mesmo recurso na abertura em tela cheia, antes de
mostrar o catálogo. Quando trocar a cor da abertura, ajuste também `backgroundColor` em
[LoaderScreenStyle.js](src/style/LoaderScreenStyle.js).

## Gate local e CI

`npm run ci:check` executa o Expo Doctor e os testes portáveis de catálogo,
cache de áudio, busca, histórico, configuração nativa, assinatura e telemetria.
O único aviso aceito automaticamente é a dependência direta
`@expo/config-plugins`, mantida por decisão explícita para os plugins locais;
uma indisponibilidade identificada da API de esquema da Expo é registrada como
aviso de rede. Qualquer outro diagnóstico do Expo Doctor reprova o gate.
O teste do manifesto Android também é chamado; quando ainda não existe um
manifesto mesclado ele informa que a validação do artefato depende do build.

O workflow em `.github/workflows/ci.yml` não usa segredos nem assina artefatos.
Builds de distribuição continuam no fluxo protegido de release.

## Conteúdo e evolução

O catálogo atual fica em `src/utils/mockMusicData.json`. A busca usa índice
Fuse.js normalizado, tolera acentos e pequenos erros, consulta número, título,
autor e letra, ordena resultados e elimina duplicidades pelo número da música.

O plano para pacotes futuros de músicas, importação do usuário, licenças e
atualizações seguras está em `docs/music-pack-roadmap.md`. Ele é planejamento;
nenhuma arquitetura de pacotes foi ativada nesta versão.

O backlog público, os bugs priorizados e o planejamento das próximas versões
estão em [ROADMAP.md](ROADMAP.md). Ideias propostas permanecem separadas das
funcionalidades já aprovadas, planejadas ou entregues.
