// Servidor local de desenvolvimento — Systema Grill
// Uso: node server.js   (depois Ctrl+C para parar)
// Abre em: http://localhost:8000/
const http = require("http");
const fs = require("fs");
const path = require("path");
const { coletarMetricas } = require("./metricas.js");

const PORTA = 8000;
const RAIZ = __dirname;

const TIPOS = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8"
};

const servidor = http.createServer((req, res) => {
  let urlPath = decodeURIComponent((req.url || "/").split("?")[0]);

  // API de métricas (JSON) para o DN Console
  if (urlPath === "/api/metrics") {
    coletarMetricas()
      .then((metricas) => {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
        res.end(JSON.stringify(metricas));
      })
      .catch(() => {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
        res.end(JSON.stringify({ online: false }));
      });
    return;
  }

  if (urlPath === "/") urlPath = "/index.html";

  const caminhoArquivo = path.join(RAIZ, urlPath);
  const dentroDaPasta = caminhoArquivo.startsWith(RAIZ);
  if (!dentroDaPasta) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Acesso negado.");
  }

  fs.readFile(caminhoArquivo, (erro, conteudo) => {
    if (erro) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Arquivo nao encontrado: " + urlPath);
    }
    const tipo = TIPOS[path.extname(caminhoArquivo).toLowerCase()] || "application/octet-stream";
    res.writeHead(200, {
      "Content-Type": tipo,
      "Cache-Control": "no-store"
    });
    res.end(conteudo);
  });
});

servidor.listen(PORTA, "0.0.0.0", () => {
  console.log("Systema Grill no ar em: http://localhost:" + PORTA + "/");
  console.log("Painel administrativo: http://localhost:" + PORTA + "/admin.html");
  console.log("Para parar, aperte Ctrl+C");
});
