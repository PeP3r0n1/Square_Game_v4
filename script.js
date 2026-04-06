//pegar o canvas do HTML
let canvas = document.getElementById("gameArea");
let ctx = canvas.getContext("2d");//"ctx" é o pincel


//Constantes do jogo
const tamanho_jogador = 30;//tamanho do jogador
const velocidade_jogador = 2.5;//velocidade do jogador


// jogador (quadrado vermelho)
let jogador = {x : 50, y : 50, tamanho : tamanho_jogador, cor : "red" };


// inimigos (array de objetos)
let inimigos = [
{x : 200, y : 200, tamanho : 40, cor : "blue", dx: 1.5, dy: 0.7},
{x : 150, y : 150, tamanho : 60, cor : "yellow", dx: -1.3, dy: 1.4},
{x : 130, y : 100, tamanho : 30, cor : "green", dx: 1, dy: -1.5}
];


//movimentação do jogador
let teclas = {};
document.addEventListener("keydown", function(event) {;
teclas[event.key] = true;

    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {

    
        event.preventDefault();
    }
});

document.addEventListener("keyup", (event) => {
teclas[event.key] = false;
});


//função para atualizar a posição do jogador
function atualizarJogador() {
    if(teclas["ArrowUp"]) jogador.y -= velocidade_jogador;
    if(teclas["ArrowDown"]) jogador.y += velocidade_jogador;
    if(teclas["ArrowLeft"]) jogador.x -= velocidade_jogador;
    if(teclas["ArrowRight"]) jogador.x += velocidade_jogador;

//limites do canvas
if(jogador.x < 0) jogador.x = 0; //Limite do mapa (esquerda)
if(jogador.y < 0) jogador.y = 0; //Limite do mapa (cima)
if(jogador.x + jogador.tamanho > canvas.width) jogador.x = canvas.width - jogador.tamanho;//limite do mapa (direita)
if(jogador.y + jogador.tamanho > canvas.height) jogador.y = canvas.height - jogador.tamanho;//limite do mapa (baixo)
}


// função para desenhar o jogador
function desenharJogador() {
    ctx.fillStyle = jogador.cor;
    ctx.fillRect(jogador.x, jogador.y, jogador.tamanho, jogador.tamanho);
}


// função para desenhar o inimigo
function desenharInimigos() {
    inimigos.forEach((inimigo) => {
    ctx.fillStyle = inimigo.cor;
    ctx.fillRect(inimigo.x, inimigo.y, inimigo.tamanho, inimigo.tamanho);
});
}

//Movimento dos inimigos
function moverInimigos() {
    inimigos.forEach((inimigos) => {
        inimigos.x += inimigos.dx;
        inimigos.y += inimigos.dy;

        //se bater nas paredes, inverte a direção
        if(inimigos.x <= 0 || inimigos.x + inimigos.tamanho >=canvas.width) {
            inimigos.dx *= -1
        }

                if(inimigos.y <= 0 || inimigos.y + inimigos.tamanho >=canvas.height) {
            inimigos.dy *= -1
        }
    })
}

//função de colisão
function houveColisao(jogador,inimigo) {
    return(
        jogador.x < inimigo.x + inimigo.tamanho &&
        jogador.x + jogador.tamanho > inimigo.x &&
        jogador.y < inimigo.y + inimigo.tamanho &&
        jogador.y + jogador.tamanho > inimigo.y
    ); 
}

//reiniciar
function reiniciar() {
    jogador.x = 50;
    jogador.y = 50;
    inicio = Date.now();
}

//controle de tempo para a vitoria
let inicio = Date.now();


    // funcao do jogo
    function gameLoop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height); // limpa o canvas

        atualizarJogador();//atualiza a posição do jogador
        moverInimigos(); //atualiza a posição do jogador
        desenharJogador();//desenha o jogador
        desenharInimigos();//desenha os inimigos

        //checa colisão com cada inimigo
        inimigos.forEach(function(inimigo) {
            if(houveColisao(jogador,inimigo)) {
                alert("COLISÃO!!!");//alerta quando tem colisão
                jogador.x = 50;//reinicia a sua posição
                jogador.y = 50;//reinicia a sua posição
            }
        });

        //verifica vitoria
        let tempo = Date.now() - inicio;
        if (tempo >= 10000) {
            alert("Você venceu!")
            reiniciar();
        }

        requestAnimationFrame (gameLoop);//repete o loop
    }
        gameLoop();