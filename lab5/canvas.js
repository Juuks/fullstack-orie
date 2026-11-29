let canvas1 = document.getElementById("canvas1");
let ctx1 = canvas1.getContext("2d");

let canvas2 = document.getElementById("canvas2");
let ctx2 = canvas2.getContext("2d");


function desenhar_quadrado(ctx, x, y, largura, altura, cor) {
    ctx.beginPath();
    ctx.fillStyle = cor;
    ctx.fillRect(x, y, largura, altura);
    ctx.closePath();
}

function desenhar_linha(ctx, x1, y1, x2, y2, cor) {
    ctx.beginPath();
    ctx.strokeStyle = cor;
    ctx.lineWidth = 1;
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.closePath();
}

// corPreenchimento ou corBorda podem ser "" quando não quiser usar
function desenhar_arco(ctx, x, y, raio, inicio, fim, corPreenchimento, corBorda) {
    ctx.beginPath();
    ctx.arc(x, y, raio, inicio, fim);
    if (corPreenchimento != "") {
        ctx.fillStyle = corPreenchimento;
        ctx.fill();
    }
    if (corBorda != "") {
        ctx.strokeStyle = corBorda;
        ctx.lineWidth = 1;
        ctx.stroke();
    }
    ctx.closePath();
}

function escrever(ctx, texto, x, y, cor, fonte) {
    ctx.beginPath();
    ctx.fillStyle = cor;
    ctx.font = fonte;
    ctx.textAlign = "center";
    ctx.fillText(texto, x, y);
    ctx.closePath();
}

function desenhar_triangulo(ctx, x1, y1, x2, y2, x3, y3, cor) {
    ctx.beginPath();
    ctx.fillStyle = cor;
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3);
    ctx.fill();
    ctx.closePath();
}


// ===== Modelo 1: formas (300 x 300) =====
function desenhar_modelo1(ctx) {
    let pi = Math.PI;

    // quadrados dos cantos de cima
    desenhar_quadrado(ctx, 0, 0, 50, 50, "blue");
    desenhar_quadrado(ctx, 250, 0, 50, 50, "red");

    // retângulos azul-claros das laterais
    desenhar_quadrado(ctx, 0, 120, 30, 60, "cyan");
    desenhar_quadrado(ctx, 270, 135, 30, 30, "cyan");

    // quadrado vermelho do meio
    desenhar_quadrado(ctx, 110, 150, 40, 40, "red");

    // "L" amarelo (esquerda) e "L" preto (direita)
    desenhar_quadrado(ctx, 0, 240, 30, 60, "yellow");
    desenhar_quadrado(ctx, 30, 270, 30, 30, "yellow");
    desenhar_quadrado(ctx, 270, 240, 30, 60, "black");
    desenhar_quadrado(ctx, 240, 270, 30, 30, "black");

    // linhas
    desenhar_linha(ctx, 50, 50, 150, 150, "blue");
    desenhar_linha(ctx, 250, 50, 150, 150, "red");
    desenhar_linha(ctx, 0, 150, 300, 150, "green");
    desenhar_linha(ctx, 150, 190, 150, 300, "green");

    // arcos de cima (meia-volta, de PI até 2*PI)
    desenhar_arco(ctx, 150, 150, 60, pi, 2 * pi, "", "green");
    desenhar_arco(ctx, 150, 150, 80, pi, 1.25 * pi, "", "green");
    desenhar_arco(ctx, 150, 150, 80, 1.75 * pi, 2* pi, "", "green");

    // arcos de baixo (um quarto de volta cada)
    desenhar_arco(ctx, 150, 300, 80, pi, 1.5 * pi, "", "green");
    desenhar_arco(ctx, 150, 300, 60, 1.5 * pi, 2 * pi, "", "green");

    // círculos
    desenhar_arco(ctx, 150, 115, 15, 0, 2 * pi, "cyan", "blue");
    desenhar_arco(ctx, 70, 220, 15, 0, 2 * pi, "yellow", "green");
    desenhar_arco(ctx, 220, 220, 15, 0, 2 * pi, "yellow", "green");

    // meio círculo de baixo
    desenhar_arco(ctx, 150, 300, 40, pi, 2 * pi, "cyan", "");

    // texto
    escrever(ctx, "Canvas", 150, 50, "gray", "20px Arial");
}


// ===== Modelo 2: casa (400 x 400) =====
function desenhar_modelo2(ctx) {
    let pi = Math.PI;

    // céu e sol
    desenhar_quadrado(ctx, 0, 0, 400, 400, "#8FFDD4");
    desenhar_arco(ctx, 300, 100, 50, 0, 2 * pi, "#FCFF2D", "");

    // chão
    desenhar_quadrado(ctx, 0, 300, 400, 100, "gray");

    // rio
    desenhar_arco(ctx, 0, 300, 50, 0, 2 * pi, "#458EFC", "");
    desenhar_quadrado(ctx, 0, 300, 50, 100, "#458EFC");
    desenhar_quadrado(ctx, 0, 350, 150, 50, "#458EFC");
    desenhar_arco(ctx, 150, 400, 50, 0, 2 * pi, "#458EFC", "");

    // casa
    desenhar_quadrado(ctx, 150, 200, 100, 100, "#86471A");
    desenhar_triangulo(ctx, 150, 200, 200, 150, 250, 200, "#F5694D");
    desenhar_quadrado(ctx, 160, 220, 30, 30, "#47BDFD");
    desenhar_quadrado(ctx, 210, 220, 30, 30, "#47BDFD");
    desenhar_quadrado(ctx, 190, 250, 20, 50, "#624423");

    // árvore da esquerda
    desenhar_quadrado(ctx, 50, 250, 20, 50, "#86471A");
    desenhar_arco(ctx, 60, 230, 30, 0, 2 * pi, "#318A26", "");

    // árvore da direita
    desenhar_quadrado(ctx, 350, 300, 20, 50, "#86471A");
    desenhar_arco(ctx, 360, 280, 30, 0, 2 * pi, "#318A26", "");
}


desenhar_modelo1(ctx1);
desenhar_modelo2(ctx2);
