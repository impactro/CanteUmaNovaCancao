# Publicação Android de Cante uma Nova Canção

Revisão em 28 de dezembro de 2026. A ficha existente usa o pacote
`br.org.icoc.novacancao`. O Google Play aceitou a 3.3.50 (código 50) no
teste interno. Na última verificação, a promoção para produção e a declaração
atualizada de Segurança dos dados estavam em análise. O código 49 é a última
versão que o projeto confirmou em produção.

## Antes do envio

1. Confirme o maior código já enviado em **Test and release → Latest releases
   and bundles**. Use um código maior do que todos os já enviados, incluindo
   os de teste interno. Mantenha o pacote existente e confirme o nome aprovado.
2. Em **Monitor and improve → Policy and programs → App content**, resolva
   qualquer pendência em **Foreground service permissions**. A declaração
   foi enviada e constava como concluída no ciclo 3.3.50. O app usa
   `FOREGROUND_SERVICE_MEDIA_PLAYBACK` para manter a faixa
   iniciada pelo usuário tocando em segundo plano e oferecer controles do
   Android. A biblioteca também registra um serviço de gravação inativo, e
   o manifesto validado não concede microfone nem
   `FOREGROUND_SERVICE_MICROPHONE`. Confira quais tipos a Console detecta no
   AAB e retire o serviço inativo do manifesto caso a Console o sinalize.
   [Regras e exemplos de declaração de serviços em primeiro plano](https://support.google.com/googleplay/android-developer/answer/13392821)
3. Prepare a demonstração de `mediaPlayback` com uma gravação autorizada
   para essa finalidade. Abra uma faixa, toque em reproduzir, vá para a tela
   inicial ou bloqueie o aparelho, mostre os controles de mídia do Android em
   funcionamento e pause pelo controle do sistema. Use o link da demonstração
   no formulário. O vídeo de bastidores é o link de história do aplicativo.
   A demonstração de 25 segundos gravada no AVD está em
   `outputs/visual/demonstracao-reproducao-segundo-plano.mp4` na pasta externa
   de artefatos. Ela mostra a reprodução iniciada no app, os controles do
   Android após sair para a tela inicial e a pausa. O arquivo é silencioso.
   O link não listado da demonstração foi anexado à declaração da Play Console.
   Guarde esse link no registro privado de publicação.
4. Reconcilie **Data safety**, anúncios, acesso ao app, público-alvo e
   classificação etária com o AAB. O uso de Analytics trata dados fora do
   dispositivo. Confira as categorias aplicáveis de identificadores de
   instalação, atividade no app, dados técnicos e localização aproximada em
   vez de declarar ausência de coleta. Confirme também a configuração de
   retenção, a exclusão a pedido e a eventual renovação do prazo por atividade
   na propriedade Analytics. [Dados tratados pelos SDKs do Firebase](https://firebase.google.com/docs/android/play-data-disclosure) ·
   [Retenção no Analytics](https://support.google.com/analytics/answer/7667196)
   A alteração visual da abertura não introduz tratamento de dados. Para a
   coleta existente, verifique se a Play exige aviso destacado e consentimento
   no app por uso de dados pessoais ou sensíveis fora da expectativa do usuário.
   [Política de dados do usuário do Google Play](https://support.google.com/googleplay/android-developer/answer/10144311)

   Em 28 de dezembro de 2026, a declaração vigente marcava ausência de coleta.
   A declaração enviada para revisão lista localização aproximada, interações,
   IDs de instalação e registros de falha do Expo Updates. A conta do Analytics
   permite o uso adicional pelo Google em produtos e serviços e em modelos
   e indicadores. A declaração inclui compartilhamento das três categorias
   do Analytics, além da coleta de registros de falha pelo Expo Updates
   como prestador. A propriedade mostrou retenção de eventos por dois meses,
   retenção de dados de usuário por 14 meses e renovação com nova atividade.
   A pergunta opcional sobre exclusão ficou sem resposta até verificar o
   procedimento de atendimento. [Compartilhamento de dados no Analytics](https://support.google.com/analytics/answer/1011397) ·
   [Declaração de privacidade do Expo Update](https://docs.expo.dev/eas-update/store-privacy-declarations/)
5. Confira o aviso **Declare your trader status** na conta, com prazo de
   1º de fevereiro de 2027. O titular deve
   escolher a situação conforme a atividade da conta e dos apps. A gratuidade
   do hinário e o link para a mentoria externa devem ser considerados nessa
   revisão. [Declaração de status comercial](https://support.google.com/googleplay/android-developer/answer/17594752)
6. Confirme os direitos da versão distribuída de cada letra, tradução,
   arranjo e gravação. O retorno HTTP do áudio confirma a disponibilidade
   técnica. Registre as permissões aplicáveis e resolva dúvidas de atribuição
   antes de adicionar material. [Lei de Direitos Autorais](https://www.planalto.gov.br/ccivil_03/leis/l9610.htm)

## Termos, política e links

- O app usa a mesma política pública cadastrada na Play Console. A página
  retornou HTTP 200 sem autenticação. Ela identifica o app e o mantenedor e
  informa o contato. A revisão publicada pelo CHub identifica a **hospedagem de
  áudio em Microsoft Azure App Service** e descreve o Expo Updates, a retenção
  do Analytics e o uso adicional dos dados pelo Google. Em futuras revisões,
  confira o conteúdo na URL pública depois do deploy.
  [Política pública](https://hub.crania.ia.br/privacidade/cante-uma-nova-cancao) ·
  [Requisitos de privacidade do Google Play](https://support.google.com/googleplay/android-developer/answer/10144311) ·
  [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- Os Termos distinguem as versões das obras e as gravações, mantêm o contato
  para correção de créditos ou revisão de conteúdo e remetem à política pública.
  O resumo interno explica buscas e downloads locais, Analytics, atualização
  do app e solicitação de exclusão de dados de análise.
- Os destinos da página **Mais** foram validados no YouTube e no site da
  CrânIA. O vídeo anterior retornou 404 e foi substituído pelo vídeo público.
  [História do app](https://www.youtube.com/watch?v=EQTXg0NoKM4) ·
  [Mentoria em Inteligência Artificial](https://crania.ia.br/mentoria) ·
  [Libertária em Código](https://www.youtube.com/@Cr%C3%A2nia-IA)
- A origem `novacancao.azurewebsites.net` respondeu HTTP 200, `audio/mpeg`
  e `Accept-Ranges: bytes` às 154 referências consultadas com HEAD. As 199
  letras continuam no catálogo local. O diagnóstico não baixou gravações.
- Dos 21 links de vídeo do catálogo, 19 retornaram metadados públicos. O
  YouTube identifica os vídeos das faixas 136 e 138 como privados.
  Confirme links autorizados para essas duas faixas antes de anunciar os vídeos.

## Gerar e validar a candidata de distribuição

1. Em um checkout da candidata aprovada, rode `npm ci`, `npm run ci:check` e
   o gate Firebase. Trate a divergência de patches apontada no Expo Doctor no
   ciclo de release e registre a combinação de dependências validada.
2. Use a chave de upload cadastrada para este pacote e gere o AAB com
   `npm run build:android-local:aab`. Os APKs desta revisão são builds locais
   de teste. [Assinatura da release](android-release-signing.md)
3. Valide package, código, target API 36, assinatura, SHA-256, manifesto e
   suporte a páginas de 16 KB no bundle e nos APKs que ele gera. Inclua no
   teste o conjunto de ABIs do AAB. [Target API do Google Play](https://support.google.com/googleplay/android-developer/answer/11926878) ·
   [Android e páginas de 16 KB](https://developer.android.com/guide/practices/page-sizes)
4. Confirme em telefone e tablet a atualização sobre a versão da loja, abertura
   a frio, legibilidade em paisagem, catálogo, busca, abertura e retorno de
   uma faixa, reprodução online e offline, controles de mídia, Termos,
   Privacidade e links. Use material autorizado para demonstração e evite
   dados pessoais nas evidências.

Inspecione o AAB gerado com o Bundletool.

```powershell
$bundle = 'android/app/build/outputs/bundle/release/app-release.aab'
$bundletool = 'C:\caminho\bundletool-all.jar'
Get-FileHash -Algorithm SHA256 -LiteralPath $bundle
& "$env:JAVA_HOME/bin/jarsigner.exe" -verify -verbose -certs $bundle
java -jar $bundletool validate --bundle=$bundle
java -jar $bundletool dump manifest --bundle=$bundle --module=base
java -jar $bundletool dump config --bundle=$bundle
```

Compare o certificado do AAB com o certificado de **upload** do Console.
A Play Store usa seu certificado de assinatura para distribuir os APKs.

## Trilha interna e produção

1. Envie o AAB à trilha **Internal testing**, confira o relatório de pré-lançamento
   e instale pela Play Store como testador.
2. Atualize as notas e as imagens da ficha para refletir a versão efetivamente
   publicada, incluindo o ícone. Confira a URL de privacidade e os contatos.
3. Com a revisão e a autorização de produção, promova o mesmo bundle aprovado
   e acompanhe Android Vitals, falhas ao voltar do detalhe e indisponibilidade
   de áudio. Use lançamento gradual se aprovado e registre os percentuais.
   [Criar e distribuir uma versão na Play Console](https://support.google.com/googleplay/android-developer/answer/9859348)
4. Confira as declarações pendentes no painel de publicação antes de enviar.
   Envie o rollout e as atualizações de declarações juntos quando estiverem
   prontos. No ciclo 3.3.50, acrescentar Segurança dos dados depois de enviar
   o bundle reiniciou a análise.

## Texto para a declaração do serviço de reprodução

> O serviço é iniciado quando o usuário toca para reproduzir o áudio de uma
> canção. Ele mantém a reprodução ao trocar de aplicativo ou bloquear a tela
> e oferece controles de mídia do Android para pausar ou retomar. Se o
> sistema atrasar o serviço, o início da faixa e a exibição dos controles
> podem atrasar. Se o serviço for interrompido, o áudio pode parar e exigir
> que o usuário retome a reprodução.

## Texto sugerido para a ficha da versão

Corrigimos o fechamento ao voltar de uma canção e restabelecemos a reprodução
e o download dos áudios. Melhoramos a navegação em tablets, simplificamos a
página Mais e renovamos o ícone mantendo o nome Cante uma Nova Canção.
