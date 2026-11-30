// inclui o módulo http
var http = require('http');
// inclui o módulo express
var express = require('express');

// cria a variável app, pela qual acessaremos
// os métodos / funções existentes no framework express
var app = express();

// método use() utilizado para definir em qual pasta estará o conteúdo estático.
// Como as páginas do site estão nas pastas dos LABs (lab1, lab2, ...),
// a pasta estática é a pasta de cima ("..") e não uma pasta public.
// dotfiles: 'ignore' para não mostrar a pasta .git
app.use(express.static(__dirname + '/..', { dotfiles: 'ignore' }));

// endereços curtos pedidos na atividade:
// <ip>/Home.html e <ip>/Project.html
app.get('/', function (req, res) {
    res.redirect('/Home.html');
});

app.get('/Home.html', function (req, res) {
    res.redirect('/lab2/index.html');
});

app.get('/Project.html', function (req, res) {
    res.redirect('/lab2/projects.html');
});

// cria o servidor
var server = http.createServer(app);

// define o número da porta que o servidor ouvirá
server.listen(80);

// mensagem exibida no console para debug
console.log("servidor rodando na porta 80...");
