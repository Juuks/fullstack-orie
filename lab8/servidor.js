var http = require('http');
var express = require('express');
var bodyParser = require('body-parser');

var app = express();
app.use(express.static(__dirname + '/public'));
// pasta de cima ("..") para usar as páginas dos outros LABs sem copiar
app.use(express.static(__dirname + '/..', { dotfiles: 'ignore' }));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');

var server = http.createServer(app);
server.listen(80);

console.log('Servidor rodando na porta 80...');

// usuários cadastrados (ficam na memória enquanto o servidor estiver ligado)
var usuarios = [];

app.get('/', function (requisicao, resposta) {
    resposta.redirect('/lab2/projects.html');
});

app.get('/cadastra', function (requisicao, resposta) {
    resposta.redirect('/Cadastro.html');
});

app.get('/login', function (requisicao, resposta) {
    resposta.redirect('/Login.html');
});

app.post('/cadastra', function (requisicao, resposta) {
    var nome = requisicao.body.nome;
    var login = requisicao.body.login;
    var senha = requisicao.body.senha;

    var existe = false;
    for (var i = 0; i < usuarios.length; i++) {
        if (usuarios[i].login == login) {
            existe = true;
        }
    }

    if (existe) {
        resposta.render('resposta', { sucesso: false, status: 'Esse login já está cadastrado', login, voltar: '/cadastra' });
    } else {
        usuarios.push({ nome, login, senha });
        resposta.render('resposta', { sucesso: true, status: 'Usuário ' + nome + ' cadastrado com sucesso', login, voltar: '/login' });
    }
});

app.post('/login', function (requisicao, resposta) {
    var login = requisicao.body.login;
    var senha = requisicao.body.senha;

    var usuario = null;
    for (var i = 0; i < usuarios.length; i++) {
        if (usuarios[i].login == login && usuarios[i].senha == senha) {
            usuario = usuarios[i];
        }
    }

    if (usuario) {
        resposta.render('resposta', { sucesso: true, status: 'Login realizado com sucesso! Bem-vindo, ' + usuario.nome, login, voltar: '/lab2/projects.html' });
    } else {
        resposta.render('resposta', { sucesso: false, status: 'Login ou senha incorretos', login, voltar: '/login' });
    }
});
