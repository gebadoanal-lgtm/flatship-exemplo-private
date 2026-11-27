/*
 * Serviço privado de exemplo.
 *
 * Fala HTTP, mas só para os vizinhos do mesmo ambiente. A verificação
 * decisiva é feita de fora: este serviço não pode ter endereço público. O
 * corpo da resposta diz isso em voz alta, para que um teste que o alcance
 * pela internet falhe de forma legível em vez de parecer sucesso.
 */
const http = require("http");
const os = require("os");

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "content-type": "text/plain" });
    return res.end("ok");
  }
  res.writeHead(200, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({
    produto: "private service",
    container: os.hostname(),
    aviso: "se você está vendo isto pela internet pública, a plataforma falhou",
  }, null, 2));
});

const port = Number(process.env.PORT ?? 3000);
server.listen(port, () => console.log(`serviço privado ouvindo em ${port}`));

process.on("SIGTERM", () => server.close(() => process.exit(0)));
