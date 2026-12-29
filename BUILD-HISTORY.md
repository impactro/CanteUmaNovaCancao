# Histórico de builds

Registro versionável e sanitizado das compilações do **Cante Uma Nova Canção**.
Não incluir segredos, caminhos privados de credenciais, dados de aparelhos,
logs brutos, APKs ou AABs.

## 2026-08-09 - Ciclo FAST de identidade, controles, dependências e build debug

### Identificação

- Objetivo: absorver o commit remoto do splash CrânIA, avançar `BRAND-002`,
  `UX-003` e o trecho atual de `LEGAL-001`, aplicar o autofix npm compatível,
  refatorar controles, executar os gates e produzir um development APK
  auditado.
- Branch e base remota: `release/3.3.51`, commit `fe33241`.
- Estado da candidata de fonte: base remota mais alterações locais ainda sem
  commit no lockfile, documentação, tela Sobre, filtros e quatro testes
  portáteis. Nenhum commit ou push foi feito neste ciclo.
- Papéis: DEV-Mobile implementou e testou; OPS resolveu o runtime somente nos
  comandos da rodada; a validação foi local e não independente.

### Implementação

- Splash nativo e Loader React Native usam o mesmo livro aberto da CrânIA,
  fundo branco, `contain`, transparência e sem espera artificial.
- A tela Sobre apresenta CrânIA EcoSystem, Fábio Souza, versão instalada e
  link oficial, sem expor e-mail pessoal na interface; o layout passou a ser
  responsivo, com cartões legíveis e ações de largura adaptativa.
- Os botões da tela Sobre foram consolidados em uma única estrutura, com área
  mínima de toque, feedback de pressão, rótulo e dica de acessibilidade.
- O filtro mantido do catálogo usa `ICI`; seu estado agora é derivado de forma
  imutável, com chave estável, seleção acessível, alvo de toque de 44 dp e
  recuperação de rolagem. Autoria e créditos históricos foram preservados.
- Foram adicionados testes para o contrato do splash, identidade da tela Sobre
  separação entre interface atual, autoria e histórico, responsividade e
  acessibilidade dos controles.
- `npm audit fix`, sem `--force`, atualizou somente transitivas corrigidas:
  `brace-expansion`, `fast-uri`, `js-yaml` e `nanoid`, além da deduplicação
  registrada no lockfile. Nenhuma dependência direta mudou.

### Artefato

- Variante: debug multi-ABI com development client; não é candidata de loja.
- Arquivo: `CanteUmaNovaCancao-3.3.50-vc50-debug-fe33241-worktree.apk`.
- Package: `br.org.icoc.novacancao`.
- Versão: `versionName 3.3.50`, `versionCode 50`.
- SDK: mínimo `24`, compilação e alvo `36`.
- ABIs: `arm64-v8a`, `armeabi-v7a`, `x86`, `x86_64`.
- Tamanho: `213.830.324` bytes, aproximadamente `203,9 MiB`.
- SHA-256: `314BC587EB5C9BAC5C2B79905690D7651B9CD43C5BED76351AC0BDCF3325C2B9`.
- Armazenamento externo:
  `<ARTIFACTS_ROOT>/CanteUmaNovaCancao/20260809-debug-build-04/`.
- Assinatura: certificado Android Debug, esquema APK v2.
- Alinhamento: `zipalign -c -P 16 -v 4` aprovado.
- Limite da variante: o APK não embute `index.android.bundle`; as mudanças
  JavaScript foram validadas pelo bundle Metro e são carregadas pelo development
  client. O APK prova a camada nativa e exige Metro para o fluxo completo.

### Tempos reais

- Autofix npm seguro: `13,0 s`.
- Reinstalação reproduzível, `npm ci`: `34,7 s`.
- Gate completo: `75,5 s`.
- Prebuild Android limpo: `9,4 s`.
- Build completo observado: aproximadamente `23 min 15 s`; o supervisor
  atingiu `20 min 04 s`, mas o mesmo Gradle continuou até criar o APK, sem uma
  segunda compilação concorrente.
- Verificação incremental final: `84,2 s`, `609` tarefas (`54` executadas e
  `555` atualizadas), com `BUILD SUCCESSFUL in 1m 23s`.

### Validação

- `npm run ci:check`: aprovado; `17/18` checks do Expo Doctor, mantendo apenas
  a exceção documentada de `@expo/config-plugins`.
- Bundle Metro: aprovado com `1.502` módulos.
- Testes de splash, Sobre, linguagem da interface e controles acessíveis:
  aprovados.
- Catálogo, áudio, cache, busca, histórico, ciclo de vida, layout adaptativo,
  Analytics, Firebase, assinatura e manifesto: aprovados.
- Recurso `splashscreen_logo.png` encontrado em cinco densidades dentro do APK;
  a variante `xxxhdpi` extraída do artefato foi inspecionada visualmente e
  preservou fundo branco, proporção e margens seguras.
- `apksigner`, `zipalign`, package, versão, quatro ABIs e ausência de nomes de
  credencial no ZIP: aprovados.
- `npm audit`: reduzido de `29` para `25` vulnerabilidades transitivas. Foram
  removidas `4` altas; permanecem `13` moderadas, `12` altas e `0` críticas na
  cadeia Expo/Metro/React Native.
- O npm oferece correção das `25` restantes somente com `--force`, instalando
  Expo `57.0.11`, mudança principal e incompatível com a base Expo 54 atual;
  essa migração destrutiva não foi aplicada neste ciclo.
- QA funcional: `BLOQUEADO`. Não havia aparelho conectado; o AVD x86_64 não
  possui aceleração e a tentativa somente leitura por software encerrou antes
  de aparecer no `adb`.

### Problemas, limites e aprendizados

```text
learning_candidate:
  papel: DEV-Mobile/SEC
  erro: 29 vulnerabilidades transitivas no lockfile
  causa: versões vulneráveis pontuais e avisos agregados da cadeia Expo 54/Metro
  correcao: npm audit fix sem force atualizou quatro famílias transitivas
  prevencao: auditar lockfile em cada ciclo e migrar SDK em ramo isolado
  evidencia: audit passou de 13 moderadas e 16 altas para 13 moderadas e 12 altas
  status: parcialmente comprovado; 25 ocorrencias exigem migração principal

learning_candidate:
  papel: DEV-Mobile
  erro: filtros alteravam objetos do estado diretamente e podiam perder seleção
  causa: array persistente com forEach e mutação de selected
  correcao: seleção derivada de newOrder com map imutável
  prevencao: estado visual derivado nunca deve ser mutado fora do setter
  evidencia: teste de controles e bundle Metro aprovados
  status: comprovado

learning_candidate:
  papel: DEV-Mobile/OPS
  erro: supervisor atingiu 20 minutos antes do fim do build CMake
  causa: quatro ABIs nativas excederam o limite externo após prebuild limpo
  correcao: provar processo e compiladores ativos, aguardar o mesmo Gradle e confirmar incrementalmente
  prevencao: reservar ao menos 30 minutos e monitorar log/PID no primeiro build após prebuild
  evidencia: APK criado e assembleDebug incremental fechou BUILD SUCCESSFUL
  status: comprovado

learning_candidate:
  papel: DEV-Mobile
  erro: teste novo presumiu que o PNG tinha exatamente 1280 por 1280 pixels
  causa: dimensao inferida da visualizacao, sem ler o cabecalho real do PNG
  correcao: validar resolucao minima, canal alpha e contrato funcional do ativo
  prevencao: testes de asset devem provar requisitos, nao dimensoes presumidas
  evidencia: PNG 1254 por 1254 RGBA e testes direcionados aprovados
  status: comprovado

learning_candidate:
  papel: DEV-Mobile/OPS
  erro: primeira chamada do apksigner nao encontrou Java
  causa: JAVA_HOME estava limitado ao comando anterior
  correcao: declarar JDK explicitamente no comando de auditoria
  prevencao: cada etapa externa recebe ambiente completo e reproduzivel
  evidencia: assinatura debug v2 verificada na repeticao
  status: comprovado

learning_candidate:
  papel: DEV-Mobile
  erro: o build completo foi iniciado antes do ultimo ajuste JavaScript do ciclo
  causa: fechamento legal foi identificado durante a auditoria do roadmap
  correcao: repetir gate completo e build incremental apos congelar o diff
  prevencao: fechar todos os itens de fonte antes de nomear a candidata final
  evidencia: gate final em 73,1 s e assembleDebug incremental aprovado
  status: comprovado

learning_candidate:
  papel: OPS/QA
  erro: AVD por software encerrou antes de se registrar no adb
  causa: hipotese de incompatibilidade ou inviabilidade do x86_64 sem aceleracao
  correcao: ainda nao comprovada; usar hipervisor autorizado ou aparelho fisico
  prevencao: tratar accel-check como gate antes do QA funcional em AVD
  evidencia: accel-check 6 e tentativa software sem dispositivo adb
  status: pendente
```

### Entrega e próximo gate

- Entregue: lockfile com autofix seguro, interface/controles refatorados, fonte
  testada localmente e development APK nativo auditado.
- Não entregue: commit/push deste ciclo, APK/AAB release, assinatura histórica,
  instalação em aparelho, QA independente ou publicação.
- Próximo gate: revisar o diff público, autorizar commit/push e executar em
  aparelho físico ou AVD acelerado a matriz de splash, Sobre, acessibilidade,
  rotação, áudio e retorno repetido da música.

## 2026-08-09 - Primeira compilação debug na estação remota

### Identificação

- Objetivo: provar o toolchain Android local e gerar APK debug verificável.
- Branch e commit: `release/3.3.51`, `d32a646`.
- Estado inicial: checkout limpo; `google-services.json` presente, validado e
  ignorado pelo Git.
- Estado final versionável: novos `AGENTS.md` e `BUILD-HISTORY.md`; código do
  aplicativo inalterado.
- Papéis: OPS provisionou o ambiente; DEV-Mobile executou prebuild e build;
  QA local não independente auditou artefato e testes.

### Artefato

- Variante: debug multi-ABI; não é candidata de loja.
- Arquivo: `CanteUmaNovaCancao-3.3.50-vc50-debug.apk`.
- Package: `br.org.icoc.novacancao`.
- Versão: `versionName 3.3.50`, `versionCode 50`.
- SDK: mínimo `24`, compilação e alvo `36`.
- ABIs: `arm64-v8a`, `armeabi-v7a`, `x86`, `x86_64`.
- Tamanho: `213.610.336` bytes, aproximadamente `203,7 MiB`.
- SHA-256: `F6855643CA6F778888EC5D57A194A67D0C4F031E26E60D6262892D646A4C3ABA`.
- Armazenamento externo: `<ARTIFACTS_ROOT>/CanteUmaNovaCancao/20260809-debug-build-01/`.
- Assinatura: certificado Android Debug, esquema APK v2; não usa a keystore
  histórica de upload.
- Alinhamento: `zipalign -c -P 16 -v 4` aprovado.

### Tempos reais

- `npm ci` inicial: `29,6 s`.
- Gate anterior ao build, `npm run ci:check`: `89,2 s`.
- Prebuild Android limpo: `24,8 s`.
- Primeira tentativa supervisionada: interrompida pelo limite do executor após
  `20 min 04 s`; não produziu artefato e não conta como compilação entregue.
- Compilação entregue, `:app:assembleDebug --no-daemon`: `37 min 36 s`, de
  `10:13:15` a `10:50:51`, com cache inicial e quatro ABIs.
- Gate completo pós-build: `65,5 s`.

Não comparar esses números diretamente com build incremental: esta rodada
baixou metadados e dependências, instalou Build Tools `35.0.0` adicional e
compilou a árvore C++ para quatro ABIs.

### Ambiente

- Node `22.23.1`; npm `10.9.8`.
- Temurin JDK `17.0.20`.
- Gradle `8.14.3`; Kotlin `2.1.20`.
- Android SDK/target `36`; Build Tools do projeto `36.0.0`.
- Build Tools adicional resolvido durante o build: `35.0.0`.
- NDK `27.1.12297006`.
- Dispositivo/AVD: não executado; o hipervisor do Windows permanece pendente.

### Validação

- `npm run ci:check`: aprovado em `65,5 s` após o build; `17/18` checks do
  Expo Doctor, com a única exceção documentada para `@expo/config-plugins`.
- Bundle Metro: aprovado com `1.502` módulos.
- Catálogo: `199` músicas; checks de áudio, cache, busca, histórico, ciclo de
  vida, conteúdo, layout adaptativo, Analytics, Firebase e assinatura
  aprovados.
- Manifesto Android gerado: aprovado pelo teste de privacidade do projeto.
- `apksigner verify --verbose --print-certs`: aprovado com assinatura debug v2.
- `zipalign -c -P 16 -v 4`: aprovado para alinhamento de `16 KB`.
- Conteúdo do ZIP: nenhum arquivo com nome de credencial, keystore, `.env` ou
  `google-services.json` encontrado.
- Resultado QA técnico local: `APROVADO` para compilação debug.
- Resultado QA funcional: `BLOQUEADO`, pois o APK ainda não foi instalado nem
  exercitado em AVD ou aparelho físico.

### Problemas, limites e riscos

- `BLOCK`, primeira tentativa: o executor encerrou o supervisor após 20 minutos
  enquanto o Gradle filho continuou órfão. A árvore exata foi diagnosticada e
  encerrada antes da nova tentativa.
- `MEDIUM`, processo: duas formas de `Start-Process` iniciaram Gradles com 25
  segundos de sobreposição porque a primeira não devolveu PID. A segunda árvore
  foi identificada e encerrada; somente a primeira produziu a candidata final.
- `NOTE`, ambiente novo: resolução remota de manifestos foi lenta e o Gradle
  instalou Build Tools `35.0.0` como dependência adicional.
- `NOTE`, dependências: avisos Kotlin/Gradle depreciados e avisos D8 de stack
  map em `play-services-auth 21.5.0`; build concluído, mas o risco de runtime
  precisa ser coberto no teste em aparelho.
- `NOTE`, development client: o manifesto debug inclui
  `SYSTEM_ALERT_WINDOW`; permissões de uma futura release devem ser auditadas
  separadamente.
- `SEC pendente`: `npm ci` reportou `13` vulnerabilidades moderadas e `16`
  altas; nenhuma atualização automática ou `--force` foi aplicada.

### Aprendizados comprovados

```text
learning_candidate:
  papel: DEV-Mobile/OPS
  erro: supervisor com timeout menor que o primeiro build deixou Gradle órfão
  causa: o timeout encerrou o shell, mas não a árvore Java descendente
  correcao: identificar e encerrar a árvore exata; executar com log persistente fora do Git
  prevencao: primeiro build usa job observável, PID capturado e log por tentativa
  evidencia: árvore antiga encerrada e assembleDebug concluído em 37 min 36 s
  status: comprovado

learning_candidate:
  papel: DEV-Mobile
  erro: duas tentativas de launcher iniciaram Gradles concorrentes
  causa: Start-Process com batch não devolveu saída confiável, mas iniciou o processo
  correcao: listar processos pelo comando do projeto e encerrar a segunda árvore
  prevencao: antes de relançar, provar ausência de gradlew do projeto; usar um log e PID únicos por tentativa
  evidencia: somente a primeira árvore permaneceu e gerou APK validado
  status: comprovado
```

### Entrega e próximo gate

- Entregue: APK debug multi-ABI com hash e logs externos.
- Não entregue: APK/AAB release, assinatura histórica, instalação ou publicação.
- Próximo gate: habilitar o hipervisor ou conectar aparelho físico; instalar o
  APK e executar a matriz funcional de telefone/tablet, áudio, rotação e retorno
  repetido da música.

## Modelo de entrega

```text
Data:
Objetivo:
Branch e commit:
Checkout:
Papel e independência:

Artefato:
- variante:
- package:
- versionName/versionCode:
- ABIs:
- tamanho:
- SHA-256:
- armazenamento externo:

Tempos reais:
- instalação/dependências:
- gates:
- prebuild:
- compilação:
- testes pós-build:

Ambiente:
- Node/npm:
- JDK:
- SDK/Build Tools/NDK/Gradle:
- dispositivo ou AVD:

Validação:
- comando | resultado | evidência

Problemas e limites:
- severidade | observado | causa/hipótese | impacto | próximo passo

Aprendizados:
learning_candidate:
  papel:
  erro:
  causa:
  correcao:
  prevencao:
  evidencia:
  status:

Entrega e próximo gate:
```

## 2026-10-17 — Preparação da estação AISTEIN-LAB

- Autorização: Fábio solicitou retomar o aplicativo, clonar o repositório e preparar SDK/dispositivos virtuais. Execução FAST/OPS pelo agente atual; sem QA independente.
- Fonte: `impactro/CanteUmaNovaCancao`, branch `release/3.3.51`, commit `4623d9b`. Checkout inicialmente limpo. Nenhum commit ou push executado.
- Ambiente: Node 24.21.0; Temurin JDK 17.0.20.1; API 36; Build Tools 36.0.0; Platform Tools 37.0.1; NDK 27.1.12297006; CMake 3.22.1; Emulator 37.2.12; imagem Google APIs API36 x86_64 revisão 7. JDK e command-line tools verificados por SHA-256 oficial.
- Dados/caches externos ao código por ANDROID_USER_HOME, ANDROID_AVD_HOME e GRADLE_USER_HOME. Inventário físico e backup das variáveis anteriores pertencem ao CServer/AISTEIN-LAB, fora do repositório público.
- Inicialização: usado `scripts/android-dependencies.bat initialize -IncludeAvdImage` com instalação npm separada. `npm ci` passou, com 857 pacotes. `package.json` e lockfile preservados.
- Testes: `npm run test:ci` passou; manifesto mesclado explicitamente não testado por depender de compilação. `npm run ci:check` reprovou no Expo Doctor: patch versions esperadas de expo/file-system/updates mais recentes que as fixadas. O aviso conhecido de config-plugins também apareceu. Nenhum bypass foi introduzido.
- Segurança de dependências: npm reportou 62 vulnerabilidades (22 moderadas, 39 altas e uma crítica). Revisão e atualização de dependências ficam pendentes de ciclo específico.
- Virtualização: Windows Hypervisor Platform habilitado pelo CMonitor com NoRestart; Windows indicou RestartNeeded. `emulator -accel-check` aprovou WHPX. AVD telefone `CUNC_Phone_API36` concluiu boot em 138008 ms, com API36 e `sys.boot_completed=1`, e foi encerrado após a verificação. Ambos os AVDs usam dois núcleos e 2 GB cada; testar sequencialmente.
- Build: gate Firebase reprovou corretamente por ausência do arquivo privado real. Prebuild e compilação não iniciados; nenhum APK/AAB, assinatura ou publicação.
- Documentação de uso: `docs/android-local-environment.md`. Logs externos mantidos no diretório Android de dados do host. Não há tempo de compilação nesta rodada, pois não ocorreu build.
- Incidente operacional: primeira tentativa de iniciar o emulador ocorreu antes do término da instalação do SDK e falhou por SDK incompleto. Após o bootstrap terminar e ANDROID_SDK_ROOT ser fornecido explicitamente, o telefone iniciou. Prevenção: aguardar instalação e validar platform-tools antes de iniciar AVD.
- Validação final dos AVDs: tablet `CUNC_Tablet_API36` concluiu boot em 189022 ms, com `sys.boot_completed=1`; telefone e tablet foram testados sequencialmente e encerrados. A preparação de ferramentas e AVDs foi concluída; o aplicativo não foi executado por depender do Firebase privado e da resolução do diagnóstico Expo. Documentação revisada com `git diff --check`, sem erros de whitespace.

## 2026-12-28 — Fechamento ao voltar do detalhe da música

- Modo FULL, perfil Codex/GPT-6. Integração e OPS inspecionaram a distribuição e compilaram. DEV-Mobile implementou, REV fez revisão de código independente e QA executou a validação funcional independente.
- Produção confirmada no Play Console: 3.3.49 (código 49), distribuída a 100% a partir de 01/08/2026. A sequência de publicação também foi conferida nas telas registradas pelo Conhecimento Liberta. O APK universal da Play usado como referência tinha SHA-256 `79198EAAE6DDB2B2F749FA1754F031747F331C266CC3DDF986E3CEFF7F8CEF07`.
- Bug de integração, P1. Abrir uma música e voltar derrubava o processo no telefone físico Android 17 e no AVD Android 16. O Logcat mostrou `ERR_USING_RELEASED_SHARED_OBJECT` em `AudioPlayer.clearLockScreenControls`. A limpeza antiga executava na desmontagem, depois que o Expo liberava o player.
- A candidata preserva a mudança de `d32a646` para limpar em `beforeRemove` e limita essa chamada aos casos em que o player solicitou os controles da tela bloqueada. O teste cobre o retorno sem iniciar reprodução e a ordem ativar, limpar e liberar quando há controles.
- Fonte do APK: `release/3.3.51` na base `1e8d4ec`, com o diff local depois registrado no commit `2b57fd5` e restrito a `src/components/Music/index.js` e `scripts/test-music-screen-lifecycle.cjs`. A alteração de catálogo investigada na triagem ficou fora da candidata.
- Artefato externo: `outputs/android/CanteUmaNovaCancao-3.3.50-vc50-audio-fix-x86_64-avd.apk`, 57.622.359 bytes, SHA-256 `1942E0FDBC49115AA9D8CA355BA51356E04EBC9EEA500D2C2801B8C8DB0A5379`. Variante release com bundle local, assinatura de teste, package `br.org.icoc.novacancao`, versão 3.3.50 (código 50), ABI x86_64, minSdk 24 e targetSdk 36.
- Ambiente: Windows, Node 24.21.0, JDK 17.0.20.1, SDK 36, Build Tools 36.0.0 e 35.0.0, NDK 27.1.12297006, CMake 3.22.1 e Gradle 8.14.3.
- Tempos medidos: `npm ci` 118,9 s na repetição após liberar o lock. `ci:check` 36,3 s. Prebuild 10,9 s. Testes portáveis da correção 45,6 s. Compilação nativa, bundle, DEX e lint da candidata em 13 min 50 s até a exigência de assinatura no empacotamento. Reempacotamento local final 237,0 s.
- O SDK recebeu Build Tools 35.0.0 para uma dependência transitiva. O Metro foi executado localmente com um worker após uma falha de spawn. O empacotamento final reaproveitou os binários nativos compilados da mesma candidata após o Ninja atingir o limite de caminho do Windows na recompilação. Os ajustes no Gradle gerado foram revertidos. O APK passou em `apksigner`, `zipalign -P 16`, inspeção do manifesto e verificação do alinhamento dos 23 ELF x86_64.
- `npm run test:ci`, revisão independente e manifesto mesclado aprovados. O Expo Doctor ainda reprova por divergências de patch em quatro dependências. A correção foi validada com o lockfile existente.
- QA independente em `CUNC_Phone_API36`, offline: nove retornos ao catálogo, incluindo cabeçalho, Voltar do Android, menu do detalhe, Busca e Cifras. Processo ativo durante o teste e nenhuma ocorrência do crash reproduzido no Logcat da candidata.

- QA independente em `CUNC_Tablet_API36`, offline e com o mesmo APK: três voltas ao catálogo em 53,8 s, com cabeçalho e Voltar do Android, rotação durante o detalhe e troca de seleção no catálogo lateral. Mesmo processo e Logcat sem o crash ou ANR do app. Total de 12 retornos nos dois AVDs. A reprodução de mídia e a instalação da candidata em aparelho físico ficaram fora da matriz executada.

```text
learning_candidate:
  papel: DEV-Mobile
  erro: crash ao voltar de uma música em 3.3.49
  causa: a limpeza na desmontagem acessava o player após o release do Expo
  correcao: limpar em beforeRemove apenas quando os controles forem solicitados
  prevencao: cobrir a ordem de limpeza e liberação no teste de regressão
  evidencia: a falha ocorreu no telefone e no AVD com a mesma pilha e passou no reteste da candidata
  status: comprovado
```

### Complemento ARM64 para o tablet físico

- APK de teste da mesma correção, commit `2b57fd5`, gerado com `:app:assembleRelease -PreactNativeArchitectures=arm64-v8a` em 338,7 s. O Gradle gerado usou um worker do Metro e assinatura de teste nesta compilação. Sua configuração original foi restaurada.
- Arquivo externo `outputs/android/CanteUmaNovaCancao-3.3.50-vc50-audio-fix-arm64-tablet.apk`, 56.074.517 bytes. SHA-256 `0C19B9C738045447455C27EEBCFAA01CDC019DB6F066754C6F507AC8A7A24C45`. O APK passou na verificação de assinatura, alinhamento e identidade do pacote 3.3.50 (código 50), ABI arm64-v8a.
- Tab A11 com Android 16 pareado por ADB sem fio. A conexão caiu na transferência do APK da Play. Após reconectar, a candidata ARM64 foi transferida por `adb push` (108,9 s), instalada com `pm install` e abriu em 1.355 ms. O QA independente aprovou duas voltas de detalhes sem crash e a abertura de um resultado de busca. A preservação da consulta ao voltar ficou inconclusiva por navegação simultânea. O QA também reproduziu o corte das miniaturas no catálogo em paisagem, tratado na próxima versão.

## 2026-12-28 — Próxima versão em teste local

- Base `2b57fd5` com alterações locais no catálogo, no splash e na página Mais. O Tab A11 físico mostrou miniaturas cortadas em paisagem porque as linhas usavam a largura da janela mesmo quando o painel cedia espaço à barra lateral. Música, Cifras e Buscar passaram a usar a largura do próprio contêiner.
- O splash usa o PNG CrânIA V2 transparente da Gestão, preservado byte a byte, com dimensão de 145 dp pelo plugin `expo-splash-screen`. A imagem mdpi gerada mede 288 × 288 e o conteúdo do logo cabe no raio seguro de 96 px.
- A página Mais destaca o vídeo de retomada, com site e canais de YouTube agrupados e ações de suporte separadas. REV independente conferiu os quatro links, compartilhamento, rotas legais, contato e aviso de falha de abertura.
- Ambiente Android e SDK iguais à correção anterior. Prebuild incremental 21,7 s. Compilação e empacotamento ARM64 146,5 s e x86_64 203,4 s, com reaproveitamento das bibliotecas nativas compiladas. Os dois APKs locais têm assinatura de teste, package `br.org.icoc.novacancao`, versão 3.3.50 (código 50), minSdk 24 e targetSdk 36.
- ARM64: `outputs/android/CanteUmaNovaCancao-proxima-versao-arm64-tablet.apk`, 56.516.221 bytes, SHA-256 `59D33922FC5568BB78BAE615CB2227A1543EB1226C5AC121E4E0BEECCB93F09E`. APK para o tablet físico.
- x86_64: `outputs/android/CanteUmaNovaCancao-proxima-versao-x86_64-avd.apk`, 57.946.488 bytes, SHA-256 `27597D327AD4B46D40E1499C6411C9B31E12DA2A03150EE3808702EE3C9C419C`.
- Testes portáveis, manifesto, assinatura e alinhamento de 16 KB passaram. O APK ARM64 contém `libreactnative.so`, mas o AVD não a carregou ao executar sob tradução de ABI. A validação do emulador seguiu com o APK x86_64 da mesma fonte.
- QA independente no AVD x86_64: em paisagem 2560 × 1600, oito linhas visíveis com miniaturas completas e indicadores dentro do painel. A busca pelo número 12 abriu o detalhe e retornou aos resultados com o mesmo PID e sem crash ou ANR. Mais exibiu o vídeo em destaque, seguido de CrânIA e Aplicativo e suporte. O APK ARM64 da próxima versão aguarda instalação no Tab A11 após a depuração sem fio voltar a aparecer.

## 2026-12-28 — Ícone com livro, folha e sol

- FAST, Codex/GPT-6, DEV-Mobile e OPS. QA local não independente. Branch `release/3.3.51`, base `2b57fd5`, com alterações locais da próxima versão. O nome Cante uma Nova Canção, o package `br.org.icoc.novacancao` e a versão 3.3.50 (código 50) foram preservados.
- Duas imagens de 1024 × 1024 foram preparadas para o ícone padrão e o adaptativo. `src/assets/loading/abertura.png` passou a ser o caminho estável da arte de abertura. A mudança de caminho preservou o conteúdo do PNG CrânIA V2. O README descreve a troca de arte e a geração de um novo APK.
- Ambiente Windows, Node 24.21.0, JDK 17.0.20.1, SDK 36, Build Tools 36.0.0, NDK 27.1.12297006 e Gradle 8.14.3. Galaxy Tab A11, Android 16, ADB sem fio.
- Instalação npm 99,5 s, `ci:check` 41,5 s, testes portáveis finais 70,8 s, gate Firebase e primeiro prebuild incremental 20,4 s, prebuild com caminho final da arte 35,5 s. Os testes portáveis e o manifesto passaram. O Expo Doctor manteve as quatro divergências de patch já conhecidas.
- A primeira compilação foi interrompida aos 466,6 s por espera HTTPS na resolução de dependências. Dois compiladores Kotlin órfãos da mesma tentativa foram encerrados. O retry offline falhou em 125,6 s por nove JARs do classpath do WebView ausentes do cache. A compilação seguinte usou Maven Central para esses grupos somente na configuração local de build.
- O APK visual ARM64 foi preparado em 7,1 s a partir do APK anterior da mesma candidata, substituindo os 15 WebP do ícone e preservando o bundle, o manifesto e a tabela de recursos. Arquivo externo `outputs/android/CanteUmaNovaCancao-3.3.50-vc50-icone-folha-sol-visual-arm64.apk`, 55.947.164 bytes, SHA-256 `1587FF3468CC6E1702E8C63E0DED1BD16678CA638BBB6C1E2307DBC821204FF3`. Verificações do APK (1,3 s): assinatura de teste v2/v3, zipalign de 16 KB, package, rótulo, Android minSdk 24, targetSdk 36 e arm64-v8a.
- O APK visual instalou sobre a candidata anterior no Galaxy Tab A11 em 129,2 s. O painel de informações do Android exibiu o ícone com a folha verde e o sol ao lado do nome completo. A abertura a frio respondeu em 1.010 ms. No teste funcional de 54 s, abrir uma canção no catálogo e voltar passou. Buscar pelo número 12, abrir a canção e voltar aos resultados passou com o mesmo processo e sem crash registrado. O telefone ficou para outra rodada a pedido de Fábio.
- A compilação final da candidata pelo Gradle passou em 780,3 s. Reaproveitou a biblioteca nativa já compilada do módulo app e recompilou as dependências. O empacotamento usou assinatura de teste de forma local. As alterações transitórias do Gradle e do repositório Maven do WebView foram revertidas após a compilação.
- APK final externo `outputs/android/CanteUmaNovaCancao-3.3.50-vc50-icone-folha-sol-arm64.apk`, 55.823.345 bytes, SHA-256 `36DEBF5BA4318FDBECE4FA8F0250AE528CCA31FAF903549519A061112A053DF6`. Assinatura v2, zipalign de 16 KB, rótulo, package, versões e ABI passaram em 1,4 s. Os 15 WebP empacotados são idênticos aos do prebuild. Os 23 ELF ARM64 passaram no alinhamento de segmentos LOAD. O manifesto final passou na verificação de privacidade.
- O APK final instalou no Tab em 147,4 s, abriu a frio em 999 ms e repetiu catálogo, busca e retorno com o mesmo processo e sem crash em 36,4 s. A arte CrânIA V2 conferiu nas cinco densidades do APK.

## 2026-12-28 — Abertura de Natal e página Mais

- A arte sazonal aprovada com árvore, CrânIA e a saudação Feliz 2027 centralizada com sombra leve passou a ocupar `src/assets/loading/abertura.png`. O fundo nativo é preto e a largura configurada é 190 dp. O PNG CrânIA V2 anterior foi preservado no diretório externo de artes.
- A página Mais começa em Assista à história do app. Os links CrânIA, as opções de suporte e as informações de versão seguem abaixo. Os testes portáveis passaram em 104,5 s e a checagem da arte final também passou após centralizar a saudação.
- FAST, Codex/GPT-6, DEV-Mobile e OPS com validação local, sobre `release/3.3.51` e `2b57fd5` com alterações locais. Mesmo ambiente da candidata do ícone, sem reinstalação npm. O prebuild sazonal levou 36,9 s e o Gradle offline compilou a página Mais em 453,9 s, com as dependências já baixadas. O prebuild da arte centralizada levou 29,5 s.
- Os cinco PNGs gerados no segundo prebuild substituíram os recursos da abertura no APK sazonal. Foram preservados o manifesto, a tabela de recursos e o bundle compilado. Empacotamento e assinatura de teste levaram 17,7 s. Arquivo externo `outputs/android/CanteUmaNovaCancao-3.3.50-vc50-natal-2027-centralizado-arm64.apk`, 56.037.276 bytes, SHA-256 `C2B31600D54530FF8D43EEB813559A8D6EBCEE64A503724A906DF47C6D24B0A0`. Identidade `br.org.icoc.novacancao`, 3.3.50 (código 50), arm64-v8a, minSdk 24, targetSdk 36. Assinatura v2/v3 e zipalign de 16 KB aprovados em 2,8 s.
- A candidata instalou em 170,3 s no Tab A11, abriu a frio em 983 ms e mostrou a obra completa na gravação de abertura. Em 18,8 s, a navegação confirmou que Mais começa no vídeo e exibe CrânIA e suporte. A gravação também mostrou a limitação de tamanho da arte na abertura nativa.

## 2026-12-28 — Abertura maior e vídeo público

- A abertura Android reaproveita o mesmo PNG em uma camada responsiva breve enquanto o catálogo inicializa. A camada some após 850 ms ou se falhar a leitura do PNG. O ícone de launcher permanece separado da arte sazonal.
- O endereço anterior do vídeo retornou HTTP 404 no YouTube oEmbed. O botão passou a usar o vídeo público `EQTXg0NoKM4`, do canal O Conhecimento Liberta. O YouTube oEmbed retornou HTTP 200 com o título e o canal esperados.
- A página Mais ficou com seis ações em lista única, sem títulos de seção ou bloco de versão. Mentoria aponta para `https://crania.ia.br/mentoria` e Libertária em Código para o canal CrânIA Libertária em Código. Ambos retornaram HTTP 200.
- FAST, Codex/GPT-6, DEV-Mobile e OPS com conferência local. Branch `release/3.3.51`, base `2b57fd5`, com alterações locais. Foi reutilizado o último prebuild porque as mudanças finais envolveram JavaScript, com a arte nativa já gerada. Compilação da abertura ampla em 356,2 s e recompilação com o menu final em 186,9 s. Mesmo SDK, JDK, NDK e Gradle das candidatas anteriores.
- APK externo `outputs/android/CanteUmaNovaCancao-3.3.50-vc50-natal-2027-menu-final-arm64.apk`, 57.084.861 bytes, SHA-256 `05661181F5FA18FD960B0245126A2D70F5D9E09A1BE943D9F90541B2928926F2`. Package `br.org.icoc.novacancao`, nome Cante uma Nova Canção, 3.3.50 (código 50), arm64-v8a, minSdk 24 e targetSdk 36. Assinatura local v2 e zipalign de 16 KB aprovados em 0,7 s. Os três endereços foram conferidos no bundle e os 15 WebP do ícone coincidiram com o prebuild.

## 2026-12-28 — Origem dos áudios e revisão de publicação

- FAST, Codex/GPT-6, DEV-Mobile, OPS e DOC. Base `2b57fd5` em `release/3.3.51` com as alterações locais acima. Identidade e numeração da candidata preservadas. Revisão de Console em leitura.
- O DNS público retornou NXDOMAIN para `novacancao.azureedge.net`. O Azure CLI confirmou o CDN clássico em estado Stopped e a origem configurada no App Service ativo `novacancao.azurewebsites.net`. A origem direta substituiu o hostname parado no app. As 154 referências responderam HEAD 200, `audio/mpeg` e `Accept-Ranges: bytes`. As 199 músicas e os nomes dos arquivos de cache seguem os mesmos.
- Termos, Política de Privacidade e links internos revisados. A política pública responde HTTP 200 e coincide com o link configurado na Play Console. A descrição pública da hospedagem e a declaração de retenção precisam ser reconciliadas conforme [o roteiro](docs/publicacao-android.md).
- A Console confirmou o código 49 como o maior enviado e ativo em produção e no teste interno. A declaração de serviço em primeiro plano aparece vencida. O roteiro inclui o texto e a sequência de demonstração para `mediaPlayback`, além da revisão de Segurança dos dados e do aviso de status comercial da conta.
- Build incremental com origem Azure e textos legais em 204,9 s. APK externo `outputs/android/CanteUmaNovaCancao-3.3.50-vc50-natal-2027-audio-restaurado-arm64.apk`, 57.083.197 bytes, SHA-256 `A3B354023AFD25B84E6E36C62C06B8A873B4237FF76A22B54F2D0242C6DF9091`. Assinatura de teste v2, zipalign e 23 bibliotecas ELF ARM64 conferidos. A primeira transferência via ADB caiu com bateria em 1%. A segunda instalou por streaming em 78 s e abriu a frio em 2.105 ms. Os testes portáveis passaram em 15,4 s.
- No Tab, os seis botões de Mais apareceram na ordem pedida e os textos novos de Termos e Privacidade abriram. O áudio chegou ao miniplayer. O teste visual mostrou a barra de tarefas do tablet sobre o botão do player em paisagem. A etapa seguinte ajustou o player à margem de segurança e adicionou rótulos acessíveis para reproduzir e pausar.
- O build com a margem de segurança levou 161,5 s. Foi instalado por streaming em 59,2 s, abriu a frio em 1.445 ms e preservou o menu simplificado. Os testes portáveis passaram em 28,9 s. O controle ficou acima da barra do Tab. Em uma faixa que ainda oferecia a opção de baixar, a sessão Android passou para `PLAYING`, avançou de 15,846 s para 18,496 s e passou para `PAUSED`. Voltar ao catálogo manteve o processo ativo.
- A revisão local da política pública no CHub descreve o App Service e o Expo Updates. Os três testes da rota pública passaram. Das referências de vídeo do catálogo, 19 retornaram metadados públicos e as faixas 136 e 138 retornaram status privado no YouTube.
- A gravação em tablet e em AVD mostrou que a transição para uma segunda tela de abertura gerava um intervalo preto. A candidata passou a usar a abertura nativa normal e a reutilizar o mesmo PNG em tamanho responsivo no cabeçalho rolável da aba Música. O cabeçalho aparece na coleção Todos.
- A compilação final da arte ampliada levou 167,0 s. Os testes portáveis finais passaram em 45,9 s. O ARM64 `outputs/android/CanteUmaNovaCancao-3.3.50-vc50-teste-final-arm64.apk` tem 57.081.301 bytes e SHA-256 `56F80BD8B801D7D52C2EED61BBB8F8ED82229CFA9D81710AAEA0CD2E1D970906`. A assinatura de teste e o alinhamento de 16 KB passaram.
- Com o Tab indisponível na última rodada, o AVD de tablet Android 16 validou o bundle e os recursos finais com as 23 bibliotecas x86_64 do APK de teste anterior da mesma base nativa. A abertura a frio levou 3.652 ms. A captura mostrou a arte ampliada acima do catálogo, com a árvore e o logo completos. Filtro Natal, abertura de uma canção, retorno com o mesmo processo e as seis ações de Mais passaram em 13,2 s. O teste físico de reprodução e pausa foi feito na candidata ARM64 anterior com o mesmo player e a mesma origem Azure.
- O Tab voltou a conectar e recebeu a candidata final em 59,1 s. A abertura a frio foi de 1.649 ms e a captura física confirmou a arte ampliada. No reteste de 18 s, a sessão de mídia registrou `PLAYING` e `PAUSED`, e a saída do detalhe manteve o processo do aplicativo. O telefone ficou fora desta rodada a pedido de Fábio.

## 2026-12-28 — Arte sazonal somente na abertura

- FAST, Codex/GPT-6, DEV-Mobile e OPS. A variante Android usa o PNG sazonal na abertura nativa e em uma transição ampliada de 1,1 s. A aba Música abre no catálogo. O README indica o arquivo a trocar na próxima campanha.
- `npm run test:ci` passou em 117,9 s. A compilação ARM64 levou 216,4 s. O APK externo `outputs/android/CanteUmaNovaCancao-3.3.50-vc50-abertura-natal-arm64.apk` tem 57.083.129 bytes e SHA-256 `1A7B7DA8E028EF95CD32A0777751C2B529CF13464B14D6E8507CC35A4EB5096B`. Assinatura de teste e alinhamento de 16 KB verificados.
- O AVD de tablet Android 16 usou o bundle e os recursos novos com as bibliotecas x86_64 da mesma base nativa. A abertura a frio levou 4.231 ms. A gravação confirmou a árvore ampliada só na abertura. O retorno da canção preservou o processo. A sessão Android continuou em `PLAYING` após ir para a tela inicial e passou para `PAUSED` pelo controle de mídia. A demonstração para a Play Console está na pasta externa de artefatos.
- A produção seguia no código 49. A geração do AAB assinável ficou pendente de acesso à chave de upload histórica. A Play Console mostra a declaração de reprodução em primeiro plano vencida.

## 2026-12-28 — Recuperação da chave e AAB 3.3.50

- OPS, Codex/GPT-6. O Dell testou a chave usada na versão 3.3.49 e o certificado coincidiu com o certificado de upload vigente na Play Console. O registro de custódia e recuperação está em [Assinatura Android release](docs/android-release-signing.md).
- O gate Firebase passou. A primeira compilação do bundle parou em 8 min 02 s por caminhos do cache CMake acima do limite do Windows. Com o cache nativo do app regenerado, a tarefa `:app:packageReleaseBundle` passou em 7 min 39 s. O ambiente manteve o JDK 17, SDK 36, Build Tools 36.0.0, NDK 27.1.12297006 e Gradle 8.14.3.
- O Dell assinou o AAB sem transferir a keystore. O artefato externo `outputs/android/CanteUmaNovaCancao-3.3.50-vc50-release.aab` tem 237.073.014 bytes e SHA-256 `7EFE6DE41E98CEAF97FADCDA3B52F79AAA763821410FDC06CDDC4BFADF2E9663`. Bundletool e verificação do JAR passaram. Todos os arquivos fora da assinatura mantiveram o mesmo hash. O manifesto confirmou package, 3.3.50, código 50, minSdk 24 e targetSdk 36. O AAB tem quatro ABIs, configuração de páginas de 16 KB e alinhamento ELF compatível em todas as bibliotecas de 64 bits.
- Os APKs de teste gerados deste bundle pelo Bundletool instalaram no AVD de tablet Android 16. O System UI do emulador atrasou a primeira abertura. Depois de aguardar o sistema, o catálogo abriu, a faixa 1 exibiu o detalhe e voltar preservou o processo do app. O Edge autenticado desconectou antes do envio para a trilha interna.

## 2026-12-28 — Publicação em teste interno

- A Play Console aceitou o AAB código 50 e mostrou a versão disponível para os testadores internos. A comparação com o código 49 não mostrou perda de dispositivos compatíveis. A Console exibiu um aviso sobre o arquivo de desofuscação. O relatório de pré-lançamento do Google iniciou o processamento.
- A promoção do mesmo bundle para produção foi salva como alteração pendente de envio. A declaração de reprodução em primeiro plano constava como concluída. A declaração de Segurança dos dados anterior marcava ausência de coleta. A declaração corrigida e a revisão da política pública foram preparadas antes de enviar o rollout para revisão.
- O CHub publicou a política revisada pelo commit `aeebc45`. Os 58 testes locais passaram, o workflow de deploy concluiu e a URL pública retornou HTTP 200 com as informações atualizadas de Analytics e Expo Updates. A Play Console confirmou a versão 3.3.50 para rollout completo e a declaração de Segurança dos dados juntas em análise. Incluir a declaração reiniciou a revisão.
- A revisão para versionamento confirmou que os arquivos de app e testes coincidem com as fontes da candidata preparada para assinatura. `npm run test:ci` passou. `npm run ci:check` parou no Expo Doctor (16 de 18 verificações), que manteve a ocorrência conhecida de `@expo/config-plugins` e as divergências de patch de `expo`, `expo-asset`, `expo-file-system` e `expo-updates`.

### Aprendizados confirmados

```text
learning_candidate:
  papel: DEV-Mobile
  erro: miniaturas cortadas e controle de mídia coberto em tablet na horizontal
  causa: linhas dimensionadas pela janela e player sem considerar a margem do sistema
  correcao: medir o painel da lista e usar os insets no miniplayer
  prevencao: testar navegação lateral e reprodução em paisagem com a barra do sistema visível
  evidencia: miniaturas inteiras no AVD e reprodução e pausa verificadas no Tab A11
  status: comprovado

learning_candidate:
  papel: DEV-Mobile
  erro: arte sazonal pequena ou exibida no lugar errado
  causa: a abertura nativa limita o desenho e o cabeçalho o mantinha na lista
  correcao: ampliar o recurso nativo apenas no carregamento antes do catálogo
  prevencao: conferir em vídeo o início a frio e o primeiro quadro do catálogo
  evidencia: a gravação no AVD mostrou a árvore na abertura e o catálogo sem cabeçalho sazonal
  status: comprovado

learning_candidate:
  papel: OPS
  erro: reprodução e download indisponíveis com a origem antiga
  causa: o domínio apontava para um CDN do Azure parado
  correcao: apontar para o App Service ativo e preservar os nomes do cache local
  prevencao: verificar DNS, content type, suporte a intervalos e uma reprodução no aparelho
  evidencia: 154 respostas HEAD válidas e sessão de mídia passou de PLAYING a PAUSED
  status: comprovado

learning_candidate:
  papel: OPS
  erro: a compilação do bundle falhou por caminhos antigos do CMake no Windows
  causa: o cache gerado ainda apontava para um diretório Gradle mais longo
  correcao: regenerar o cache nativo do app com a raiz Gradle atual
  prevencao: regenerar caches nativos depois de mudar a raiz do projeto ou do Gradle
  evidencia: recompilação concluída para as quatro ABIs e AAB validado pelo Bundletool
  status: comprovado

learning_candidate:
  papel: OPS
  erro: revisão reiniciada após acrescentar a declaração de Segurança dos dados
  causa: a atualização da declaração foi enviada depois do rollout
  correcao: reconciliar a declaração com Firebase Analytics e Expo Updates e enviá-la com o rollout
  prevencao: revisar as declarações e conferir a política na URL pública antes de enviar a versão
  evidencia: política atualizada retornou HTTP 200 e os dois itens apareceram juntos em análise
  status: comprovado
```
