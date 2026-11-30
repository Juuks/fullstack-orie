# P2 - Lista de convidados da FEI

Prova do semestre passado (27/05/2026), corrigida. A referência do que era pedido está em [P2-27_05_2026](P2-27_05_2026/).

## Como rodar

```
npm install
node servidor.js
```

Antes, copie o `config.exemplo.js` para `config.js` e coloque a string de conexão do MongoDB Atlas (o `config.js` não vai para o GitHub por causa da senha).

Depois abra `http://localhost/`.

## O que foi corrigido

| Problema na prova | Correção |
|---|---|
| A rota `/` só mostrava o `home.ejs`, sem buscar nada no banco | `app.get('/')` faz `find().toArray()` e manda a lista para o template |
| A rota `/lista` usava variáveis que não existiam (`db_nome`, `db_senha`, `items` antes do `find`) | Removida; a lista é montada na própria `/` |
| O `for` do `home.ejs` não tinha fechamento (`<% } %>`) e usava uma variável `qtde` que não vinha do servidor | `for` percorre `convidados` e fecha com `<% } %>` |
| Faltava o total de pessoas | Soma no servidor: `total = total + 1 + acompanhantes` (o convidado conta como 1) |
| A quantidade era salva como texto (`"6"`) | `parseInt(req.body.qtde)` para salvar como número |
| `body-parser` era usado mas não estava no `package.json` | Adicionado |
| A senha do banco estava escrita no `servidor.js` | Movida para o `config.js` (no `.gitignore`) |
| `home.html` e `script.js` sobrando na `public` | Removidos; a home é o `home.ejs` |
| CSS com `position: absolute; left: 40%` para centralizar | `text-align: center` no `body` |

---

# Resumo para a prova

## 1. Estrutura de um projeto Node

```
projeto/
├── public/        ← arquivos estáticos (HTML, CSS, imagens): entregues como estão
├── views/         ← templates .ejs: o servidor monta o HTML na hora
├── servidor.js
└── package.json   ← lista de dependências (npm install lê ele)
```

- `npm init` cria o `package.json`; `npm install express` instala e anota a dependência.
- `node_modules` fica fora do Git (`.gitignore`): quem baixar o projeto roda `npm install`.

## 2. Servidor básico

```js
var http = require('http');
var express = require('express');
var bodyParser = require('body-parser');

var app = express();
app.use(express.static('./public'));                    // pasta estática
app.use(bodyParser.urlencoded({ extended: false }));    // para ler o POST
app.use(bodyParser.json());
app.set('view engine', 'ejs');                          // templates com EJS
app.set('views', './views');                            // pasta dos templates

var server = http.createServer(app);
server.listen(80);                                      // porta 80 = padrão do HTTP
```

- `app.get('/', function (req, resp) { resp.redirect('/pagina.html'); })` → redireciona.
- Para acessar de outro computador: `ipconfig` mostra o IP, e o outro abre `http://<ip>/`.

## 3. GET x POST

| | GET | POST |
|---|---|---|
| Onde vão os dados | Na URL (`?nome=fulano`) | No corpo da requisição |
| No servidor | `req.query.nome` | `req.body.nome` (precisa do body-parser) |
| Rota | `app.get('/rota', ...)` | `app.post('/rota', ...)` |

```html
<form action="/cadastra" method="post">
    <input type="text" name="nome">   <!-- name = nome do campo no req.body -->
    <input type="submit" value="Enviar">
</form>
```

## 4. EJS (páginas dinâmicas)

```js
resp.render('resposta', { nome: 'Felipe', lista: items });   // views/resposta.ejs
```

| Tag | Para que serve |
|---|---|
| `<%= variavel %>` | Mostra o valor |
| `<% codigo %>` | Executa JS sem mostrar (`if`, `for`) |

```ejs
<% for (var i = 0; i < lista.length; i++) { %>
    <p><%= lista[i].titulo %></p>
<% } %>

<% if (qtde == 0) { %>
    <p>Esgotado</p>
<% } else { %>
    <p>Disponíveis: <%= qtde %></p>
<% } %>
```

Não esquecer de **fechar** o `for` / `if` com `<% } %>`.

## 5. Banco de dados

- **Relacional** (MySQL, PostgreSQL): tabelas, linhas (tuplas), colunas (atributos), SQL.
- **Não relacional / NoSQL** (MongoDB): documentos JSON agrupados em *collections*; várias collections formam o banco.
- **SGBD**: software que gerencia o banco. **MongoDB Compass**: interface gráfica para ver/editar.

### Conexão (mongodb@4.12)

```js
var mongodb = require('mongodb');
const MongoClient = mongodb.MongoClient;
const uri = '...string do Atlas...';
const client = new MongoClient(uri, { useNewUrlParser: true });

var dbo = client.db('nome_do_banco');          // banco
var usuarios = dbo.collection('usuarios');     // collection
```

O banco e a collection são criados sozinhos no primeiro `insertOne`.

### CRUD

| Operação | Código | Como saber se deu certo |
|---|---|---|
| **C**reate | `colecao.insertOne(dados, function (err) {...})` | `err` |
| **R**ead | `colecao.find(filtro).toArray(function (err, items) {...})` | `items.length == 0` → não achou |
| **U**pdate | `await colecao.updateOne(filtro, { $set: {...} })` | `result.matchedCount == 0` → não achou |
| **D**elete | `await colecao.deleteOne(filtro)` | `result.deletedCount == 0` → não achou |

- `find()` vazio → traz **todos** os documentos.
- Filtro = objeto com os campos que precisam bater: `{ db_login: req.body.login, db_senha: req.body.senha }`.
- Buscar pelo id: `{ _id: new mongodb.ObjectId(req.body.id) }`.

### Operadores

| Operador | Exemplo | O que faz |
|---|---|---|
| `$set` | `{ $set: { senha: 'nova' } }` | Troca o valor |
| `$inc` | `{ $inc: { qtde: -1 } }` | Soma/subtrai do valor atual |
| `$gt` | `{ qtde: { $gt: 0 } }` | "maior que" (usado no filtro) |
| `$rename` | `{ $rename: { antigo: 'novo' } }` | Renomeia um campo |

### Exemplos completos

```js
// Create
app.post('/cadastrar_usuario', function (req, resp) {
    var data = { db_nome: req.body.nome, db_login: req.body.login, db_senha: req.body.senha };
    usuarios.insertOne(data, function (err) {
        if (err) {
            resp.render('resposta', { resposta: 'Erro ao cadastrar!' });
        } else {
            resp.render('resposta', { resposta: 'Cadastrado com sucesso!' });
        }
    });
});

// Read (login)
app.post('/logar_usuario', function (req, resp) {
    var data = { db_login: req.body.login, db_senha: req.body.senha };
    usuarios.find(data).toArray(function (err, items) {
        if (items.length == 0) {
            resp.render('resposta', { resposta: 'Usuário/senha não encontrado!' });
        } else {
            resp.render('resposta', { resposta: 'Logado com sucesso!' });
        }
    });
});

// Update (vender = diminuir 1 só se ainda tiver)
app.post('/vender_carro', async function (req, resp) {
    try {
        var filtro = { _id: new ObjectId(req.body.id), qtde_disponivel: { $gt: 0 } };
        const result = await carros.updateOne(filtro, { $inc: { qtde_disponivel: -1 } });
        if (result.matchedCount == 0) {
            resp.render('resposta', { resposta: 'Carro esgotado!' });
        } else {
            resp.render('resposta', { resposta: 'Carro vendido!' });
        }
    } catch (err) {
        resp.render('resposta', { resposta: 'Erro ao vender!' });
    }
});

// Delete
app.post('/remover_carro', async function (req, resp) {
    try {
        const result = await carros.deleteOne({ _id: new ObjectId(req.body.id) });
        if (result.deletedCount == 0) {
            resp.render('resposta', { resposta: 'Não encontrado!' });
        } else {
            resp.render('resposta', { resposta: 'Removido!' });
        }
    } catch (err) {
        resp.render('resposta', { resposta: 'Erro ao remover!' });
    }
});
```

Callback (`function (err, items)`) e `async`/`await` com `try`/`catch` fazem a mesma coisa; só muda o jeito de escrever.

### Calcular algo com os dados (ex.: total da P2)

```js
convidados.find().toArray(function (err, items) {
    var total = 0;
    for (var i = 0; i < items.length; i++) {
        total = total + 1 + items[i].db_qtde;   // convidado + acompanhantes
    }
    resp.render('home', { convidados: items, total });
});
```

Valores que vêm do formulário são **texto**: use `parseInt()` antes de salvar ou somar (`"1" + "2"` = `"12"`).

## 6. Web API (JSON)

```js
app.get('/usuarios', function (req, resp) {
    usuarios.find().toArray(function (err, items) {
        resp.json(items);     // responde com JSON em vez de HTML
    });
});
```

API = forma de um programa usar outro (troca de dados sem pessoas no meio), normalmente em JSON.

## 7. Revisão rápida do front

- **CSS**: seletores `tag`, `.classe`, `#id`; centralizar com `display: flex; justify-content: center; align-items: center;` ou `text-align: center`; `margin: 0 auto` centraliza um bloco com largura definida.
- **JS no navegador**: `document.getElementById('id')`, `elemento.style.setProperty('cor', 'red')`, `Math.floor(Math.random() * 100)`.
- **Canvas**: `ctx = canvas.getContext('2d')`; `fillRect`, `arc(x, y, r, inicio, fim)` em radianos, `moveTo`/`lineTo` + `stroke`, `fillText`, `drawImage`; animação com `requestAnimationFrame(funcao)`.
