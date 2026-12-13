const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { execFile } = require("node:child_process");

const HOST = "127.0.0.1";
const PORT = Number(process.env.PORT || 41731);
const PAGE = path.join(__dirname, "index.html");

if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
  throw new RangeError("PORT deve ser um número entre 1 e 65535.");
}

function openBrowser(url) {
  if (process.platform === "win32") execFile("cmd", ["/c", "start", "", url]);
  else if (process.platform === "darwin") execFile("open", [url]);
  else execFile("xdg-open", [url]);
}

const server = http.createServer((request, response) => {
  const requestPath = new URL(request.url || "/", `http://${HOST}`).pathname;
  if (requestPath !== "/" && requestPath !== "/index.html") {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Não encontrado");
    return;
  }

  fs.readFile(PAGE, (error, content) => {
    if (error) {
      response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      response.end(`Não foi possível carregar a interface: ${error.message}`);
      return;
    }
    response.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Length": content.length,
      "Cache-Control": "no-store"
    });
    response.end(content);
  });
});

server.on("error", (error) => {
  console.error(`Não foi possível iniciar o servidor em ${HOST}:${PORT}: ${error.message}`);
  process.exitCode = 1;
});

server.listen(PORT, HOST, () => {
  const address = `http://${HOST}:${server.address().port}/`;
  console.log(`Editor LRC aberto em ${address}`);
  console.log("Mantenha esta janela aberta. Pressione Ctrl+C para encerrar.");
  openBrowser(address);
});

function shutdown() {
  server.close(() => process.exit(0));
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
