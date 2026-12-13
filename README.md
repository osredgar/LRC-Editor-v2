# Editor de letras LRC

Aplicativo local para sincronizar letras com músicas. A interface funciona em português brasileiro e inglês; os arquivos de áudio e letra são processados localmente no navegador.

## Executar

1. Instale uma versão recente do Node.js.
2. Na pasta do projeto, execute `npm start`.
3. O servidor abre o editor no navegador e fica ativo enquanto a janela do terminal permanecer aberta. Pressione `Ctrl+C` para encerrá-lo.

Não é necessário instalar dependências para executar o aplicativo. Para compilar os utilitários TypeScript, execute `npm install` e depois `npm run build`.
O servidor usa a porta local `41731` para permitir que os rascunhos sejam recuperados entre execuções. Se essa porta já estiver ocupada, defina outra porta em `PORT` (por exemplo, no PowerShell: `$env:PORT=41732; npm start`).

## Usar o editor

1. Carregue um arquivo de música e um arquivo de letra `.txt` ou `.lrc`.
2. Edite cada verso diretamente. Pressione `Enter` para dividir uma linha ou `Backspace` no início para juntá-la à anterior. Use **♪♫** para inserir esses caracteres no cursor da linha selecionada ou no final dela.
3. Use **⏱** ou **Seta para baixo** para marcar o tempo atual. Use **▶** para reproduzir a partir da marcação da linha.
4. As ações de limpeza podem ser desfeitas pelo botão **Desfazer**.
5. Informe o nome do arquivo e selecione **Salvar .lrc** para exportar a letra.

O editor avisa antes de trocar arquivos quando há alterações não salvas, mantém um rascunho local para recuperação e avisa ao sair com alterações pendentes. Selecione **Idioma / Language** para alternar entre português brasileiro e inglês.

O servidor escuta somente em `127.0.0.1`. A reprodução depende dos formatos e codecs suportados pelo navegador; se um arquivo não tocar, tente MP3 ou WAV.
