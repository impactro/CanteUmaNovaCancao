# Assinatura Android release

O `bundleRelease` usa exclusivamente a chave de upload configurada no ambiente.
O prebuild e os builds debug não precisam dessas variáveis.

Variáveis obrigatórias:

- `ANDROID_UPLOAD_KEYSTORE`: caminho absoluto do arquivo de keystore;
- `ANDROID_UPLOAD_KEY_ALIAS`: alias da chave de upload;
- `ANDROID_UPLOAD_STORE_PASSWORD`: senha do keystore;
- `ANDROID_UPLOAD_KEY_PASSWORD`: senha da chave.

Exemplo de sessão PowerShell, sem valores reais:

```powershell
$env:ANDROID_UPLOAD_KEYSTORE = 'C:\caminho-seguro\upload-key.jks'
$env:ANDROID_UPLOAD_KEY_ALIAS = '<alias>'
$env:ANDROID_UPLOAD_STORE_PASSWORD = '<senha-do-keystore>'
$env:ANDROID_UPLOAD_KEY_PASSWORD = '<senha-da-chave>'
npm run build:android-local:aab
```

O arquivo e as senhas não devem ser copiados para este repositório, para
`gradle.properties`, para a documentação, para logs ou para artefatos de
agentes. A configuração persistente fica no config plugin
`plugins/withAndroidReleaseSigning.cjs`, que é reaplicado por
`npm run prebuild:android`.

Quando alguma variável estiver ausente, o caminho não for absoluto ou o arquivo
não existir, `bundleRelease` encerra com uma mensagem explícita antes de
executar as tarefas do build. Isso evita publicar acidentalmente um AAB
assinado com `debug.keystore`.

## Custódia e recuperação

- O Dell Gestão mantém a chave de upload usada na versão 3.3.49 (código 49).
  A credencial fica protegida pelo usuário Windows do Dell. Um teste de
  assinatura local confirmou que a chave está operacional.
- A impressão digital SHA-256 do certificado de upload vigente, conferida na
  Play Console, é
  `8D:12:E0:01:84:B2:A4:46:08:1E:61:CD:EE:0B:15:7D:4F:DB:AE:10:F7:DD:75:DE:7E:4E:A5:04:A6:98:49:B4`.
  Use esse certificado para conferir o AAB antes de enviá-lo.
- AIstein-LAB e PC-IA são os destinos de backup designados. As cópias usam
  envelopes criptografados para o usuário Windows de cada host, guardados
  em pasta local restrita fora do Git e do Drive. A localização exata e as
  evidências de restauração ficam no registro operacional privado.
- Em 28/12/2026, o Dell gerou os dois envelopes. O AIstein-LAB conferiu o
  hash, guardou a cópia local e recuperou a estrutura do keystore em memória.
  O PC-IA guardou a cópia local, recuperou o keystore e assinou um JAR de
  teste com o certificado de upload vigente.
- Na recuperação, abra o envelope sob o usuário autorizado do host, confira
  a impressão digital e assine um arquivo de teste antes de usar a chave
  em um AAB. Use apenas o certificado público, os hashes ou o AAB assinado
  nos retornos de verificação.
