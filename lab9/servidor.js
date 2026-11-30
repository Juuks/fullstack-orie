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
const uri = require('./config').uri;
const client = new MongoClient(uri, { useNewUrlParser: true });

var dbo = client.db('blog');
var posts = dbo.collection('posts');

var server = http.createServer(app);
server.listen(80);

console.log('Servidor rodando na porta 80...');

app.get('/', function (req, resp) {
    resp.redirect('/lab2/projects.html');
});

app.get('/blog', function (req, resp) {
    posts.find().toArray(function (err, items) {
        if (err) {
            console.log(err);
            resp.render('resposta', { resposta: 'Erro ao buscar os posts!' });
        } else {
            resp.render('blog', { posts: items });
        }
    });
});

app.post('/cadastrar_post', function (req, resp) {
    var data = { titulo: req.body.titulo, resumo: req.body.resumo, conteudo: req.body.conteudo };

    posts.insertOne(data, function (err) {
        if (err) {
            console.log(err);
            resp.render('resposta', { resposta: 'Erro ao cadastrar o post!' });
        } else {
            resp.render('resposta', { resposta: 'Post Cadastrado' });
        }
    });
});
