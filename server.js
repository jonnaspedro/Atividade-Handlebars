const express = require("express");
const exphbs = require("express-handlebars");

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.engine("handlebars", exphbs.engine({ defaultLayout: false }));
app.set("view engine", "handlebars");

let pessoas = [
  { id: 1, nome: "Pessoa 1" },
  { id: 2, nome: "Pessoa 2" },
  { id: 3, nome: "Pessoa 3" },
];

app.get("/", (req, res) => {
  res.render("home");
});

app.get("/pessoas", (req, res) => {
  res.render("listarPessoas", { pessoas });
});

app.get("/pessoas/nova", (req, res) => {
  res.render("cadastrarPessoas");
});

app.post("/pessoas", (req, res) => {
  const nome = req.body.nome?.trim();
  if (!nome) return res.status(400).send("O campo nome é obrigatório!");

  const novaPessoa = {
    id: pessoas.length ? pessoas[pessoas.length - 1].id + 1 : 1,
    nome,
  };

  pessoas.push(novaPessoa);
  res.redirect("/pessoas");
});

app.get("/pessoas/:id", (req, res) => {
  const id = Number(req.params.id);
  const pessoaEncontrada = pessoas.find((p) => p.id === id);

  if (!pessoaEncontrada) return res.status(404).send("Pessoa não encontrada");

  res.render("detalharPessoas", { pessoa: pessoaEncontrada });
});

app.get("/pessoas/:id/editar", (req, res) => {
  const id = Number(req.params.id);
  const pessoaEncontrada = pessoas.find((p) => p.id === id);

  if (!pessoaEncontrada) return res.status(404).send("Pessoa não encontrada");

  res.render("editarPessoas", { pessoa: pessoaEncontrada });
});

app.post("/pessoas/:id/editar", (req, res) => {
  const id = Number(req.params.id);
  const pessoa = pessoas.find((p) => p.id === id);

  if (!pessoa) return res.status(404).send("Pessoa não encontrada");

  const novoNome = req.body.nome?.trim();
  if (!novoNome) return res.status(400).send("O campo nome é obrigatório!");

  pessoa.nome = novoNome;
  res.redirect("/pessoas");
});

app.post("/pessoas/:id/excluir", (req, res) => {
  const id = Number(req.params.id);
  pessoas = pessoas.filter((p) => p.id !== id);
  res.redirect("/pessoas");
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
