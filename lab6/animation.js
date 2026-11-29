let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

let bola = {
    x: 100,
    y: 100,
    raio: 25,
    img: new Image(),
    desenha: function () {
        this.img.src = "img/bola.png";
        ctx.beginPath();
        ctx.drawImage(this.img, this.x, this.y, 2 * this.raio, 2 * this.raio);
        ctx.closePath();
    }
}

function animacao() {
    ctx.clearRect(0, 0, 300, 300);
    bola.desenha();
    requestAnimationFrame(animacao);
}
animacao();

document.addEventListener("mousemove", function (evento) {
    let rect = canvas.getBoundingClientRect();
    let x_mouse = evento.clientX - rect.left;
    let y_mouse = evento.clientY - rect.top;

    // centraliza a imagem no ponteiro (o x e y da imagem é o canto de cima/esquerda)
    let x = x_mouse - bola.raio;
    let y = y_mouse - bola.raio;

    // não deixa a imagem sair do canvas
    if (x < 0) { x = 0; }
    if (y < 0) { y = 0; }
    if (x > canvas.width - 2 * bola.raio) { x = canvas.width - 2 * bola.raio; }
    if (y > canvas.height - 2 * bola.raio) { y = canvas.height - 2 * bola.raio; }

    bola.x = x;
    bola.y = y;
});
