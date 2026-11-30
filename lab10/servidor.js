var http = require('http');
var express = require('express');
var bodyParser = require('body-parser');
var mongodb = require('mongodb');

var app = express();
app.use(express.static(__dirname + '/public'));
// pasta de cima ("..") para usar as páginas dos outros LABs sem copiar
app.use(express.static(__dirname + '/..', { dotfiles: 'ignore' }));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

// a string de conexão do Atlas fica no config.js (fora do GitHub por causa da senha)
const MongoClient = mongodb.MongoClient;
const ObjectId = mongodb.ObjectId;
const uri = require('./config').uri;
const client = new MongoClient(uri, { useNewUrlParser: true });

var dbo = client.db('concessionaria');
var usuarios = dbo.collection('usuarios');
var carros = dbo.collection('carros');

var server = http.createServer(app);
server.listen(80);

console.log('Servidor rodando na porta 80...');

app.get('/', function (req, resp) {
    resp.redirect('/lab2/projects.html');
});

// ---------- usuários ----------

app.post('/cadastrar_usuario', function (req, resp) {
    var data = { db_nome: req.body.nome, db_login: req.body.login, db_senha: req.body.senha };

    usuarios.insertOne(data, function (err) {
        if (err) {
            console.log(err);
            resp.render('resposta', { resposta: 'Erro ao cadastrar usuário!', link: '/cadastro.html' });
        } else {
            resp.render('resposta', { resposta: 'Usuário cadastrado com sucesso!', link: '/login.html' });
        }
    });
});

app.post('/logar_usuario', function (req, resp) {
    var data = { db_login: req.body.login, db_senha: req.body.senha };

    usuarios.find(data).toArray(function (err, items) {
        if (err) {
            resp.render('resposta', { resposta: 'Erro ao logar usuário!', link: '/login.html' });
        } else if (items.length == 0) {
            resp.render('resposta', { resposta: 'Usuário/senha não encontrado!', link: '/login.html' });
        } else {
            resp.redirect('/gerencia');
        }
    });
});

// ---------- carros ----------

app.get('/carros', function (req, resp) {
    carros.find().toArray(function (err, items) {
        if (err) {
            resp.render('resposta', { resposta: 'Erro ao buscar os carros!', link: '/carros' });
        } else {
            resp.render('carros', { carros: items });
        }
    });
});

app.get('/gerencia', function (req, resp) {
    carros.find().toArray(function (err, items) {
        if (err) {
            resp.render('resposta', { resposta: 'Erro ao buscar os carros!', link: '/gerencia' });
        } else {
            resp.render('gerencia', { carros: items });
        }
    });
});

app.post('/cadastrar_carro', function (req, resp) {
    var data = {
        marca: req.body.marca,
        modelo: req.body.modelo,
        ano: parseInt(req.body.ano),
        qtde_disponivel: parseInt(req.body.qtde_disponivel)
    };

    carros.insertOne(data, function (err) {
        if (err) {
            console.log(err);
            resp.render('resposta', { resposta: 'Erro ao cadastrar carro!', link: '/gerencia' });
        } else {
            resp.render('resposta', { resposta: 'Carro cadastrado com sucesso!', link: '/gerencia' });
        }
    });
});

app.post('/atualizar_carro', async function (req, resp) {
    try {
        var filtro = { _id: new ObjectId(req.body.id) };
        var newData = {
            $set: {
                marca: req.body.marca,
                modelo: req.body.modelo,
                ano: parseInt(req.body.ano),
                qtde_disponivel: parseInt(req.body.qtde_disponivel)
            }
        };

        const result = await carros.updateOne(filtro, newData);

        if (result.matchedCount == 0) {
            resp.render('resposta', { resposta: 'Carro não encontrado!', link: '/gerencia' });
        } else {
            resp.render('resposta', { resposta: 'Carro atualizado com sucesso!', link: '/gerencia' });
        }
    } catch (err) {
        console.error(err);
        resp.render('resposta', { resposta: 'Erro ao atualizar carro!', link: '/gerencia' });
    }
});

app.post('/vender_carro', async function (req, resp) {
    try {
        // só vende se ainda tiver carro disponível ($gt = maior que)
        var filtro = { _id: new ObjectId(req.body.id), qtde_disponivel: { $gt: 0 } };
        var newData = { $inc: { qtde_disponivel: -1 } };

        const result = await carros.updateOne(filtro, newData);

        if (result.matchedCount == 0) {
            resp.render('resposta', { resposta: 'Carro esgotado!', link: '/gerencia' });
        } else {
            resp.render('resposta', { resposta: 'Carro vendido com sucesso!', link: '/gerencia' });
        }
    } catch (err) {
        console.error(err);
        resp.render('resposta', { resposta: 'Erro ao vender carro!', link: '/gerencia' });
    }
});

app.post('/remover_carro', async function (req, resp) {
    try {
        var filtro = { _id: new ObjectId(req.body.id) };
        const result = await carros.deleteOne(filtro);

        if (result.deletedCount == 0) {
            resp.render('resposta', { resposta: 'Carro não encontrado!', link: '/gerencia' });
        } else {
            resp.render('resposta', { resposta: 'Carro removido com sucesso!', link: '/gerencia' });
        }
    } catch (err) {
        console.error(err);
        resp.render('resposta', { resposta: 'Erro ao remover carro!', link: '/gerencia' });
    }
});
