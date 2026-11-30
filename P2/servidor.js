require("colors")

var http = require("http")
var express = require("express")
var bodyParser = require("body-parser")
var mongodb = require("mongodb")

var app = express()

// a string de conexão fica no config.js (fora do GitHub por causa da senha)
const MongoClient = mongodb.MongoClient;
const uri = require("./config").uri;
const client = new MongoClient(uri, { useNewUrlParser: true });

var dbo = client.db("Convidados_P2");
var convidados = dbo.collection("Convidados");

app.use(express.static(__dirname + "/public"))
app.use(bodyParser.urlencoded({ extended: false }))
app.use(bodyParser.json())
app.set("view engine", "ejs")
app.set("views", __dirname + "/views")

var server = http.createServer(app)
server.listen(80)
console.log("Servidor Rodando...".rainbow)

// a home busca os convidados no banco e monta a lista
app.get("/", function (req, resp) {
    convidados.find().toArray(function (err, items) {
        if (err) {
            console.log(err);
            resp.render("resposta", { resposta: "Erro ao buscar a lista!" })
        } else {
            // total = cada convidado (1) + os acompanhantes dele
            var total = 0;
            for (var i = 0; i < items.length; i++) {
                total = total + 1 + parseInt(items[i].db_qtde);
            }
            resp.render("home", { convidados: items, total })
        }
    })
})

app.post("/cadastro", function (req, resp) {
    var data = { db_nome: req.body.nome, db_qtde: parseInt(req.body.qtde) };

    convidados.insertOne(data, function (err) {
        if (err) {
            console.log(err);
            resp.render("resposta", { resposta: "Erro ao adicionar à lista!" })
        } else {
            resp.render("resposta", { resposta: "Convidado incluído com sucesso!" })
        }
    })
})
