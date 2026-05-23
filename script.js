const player = document.getElementById('player');
const playerAvatar = document.getElementById('player-avatar');
const witchHair = document.getElementById('witch-hair');
const charNameDisplay = document.getElementById('char-name');

// Configurações mecânicas dos 3 personagens
const characters = [
    { name: "THORIN (GUERREIRO)", avatar: "🛡️⚔️", hair: false, speed: 4, jumpForce: 12 },
    { name: "ELARA (PRINCESA)", avatar: "👸🏽", hair: false, speed: 5, jumpForce: 14 }, // Pula mais alto
    { name: "MORGANILLA (BRUXA)", avatar: "🧙‍♀️", hair: true, speed: 3, jumpForce: 10 }   // Mais lenta, mas flutua
];

let charIndex = 0;

// Variáveis de Física do Jogador
let posX = 100;
let posY = 0; // Distância do chão
let velocityY = 0;
let isJumping = false;
const gravity = 0.6;

// Estado das teclas pressionadas
const keys = {
    a: false,
    d: false,
    space: false
};

// Captura comandos do teclado
window.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'a') keys.a = true;
    if (e.key.toLowerCase() === 'd') keys.d = true;
    if (e.key === ' ' || e.code === 'Space') {
        keys.space = true;
        e.preventDefault(); // Evita rolar a página
    }
});

window.addEventListener('keyup', (e) => {
    if (e.key.toLowerCase() === 'a') keys.a = false;
    if (e.key.toLowerCase() === 'd') keys.d = false;
    if (e.key === ' ' || e.code === 'Space') keys.space = false;
});

// Troca de personagem em tempo real
function switchCharacter() {
    charIndex = (charIndex + 1) % characters.length;
    const current = characters[charIndex];
    
    charNameDisplay.innerText = current.name;
    playerAvatar.innerText = current.avatar;
    
    // Mostra o cabelo louro apenas se for a bruxa
    witchHair.style.display = current.hair ? 'block' : 'none';
}

// GAME LOOP (Roda continuamente atualizando a física)
function updateGame() {
    const currentProps = characters[charIndex];
    let isMoving = false;

    // Movimento para Trás (Esquerda)
    if (keys.a) {
        posX -= currentProps.speed;
        player.style.transform = "scaleX(-1)"; // Espelha o sprite para olhar para a esquerda
        isMoving = true;
    }
    
    // Movimento para Frente (Direita)
    if (keys.d) {
        posX += currentProps.speed;
        player.style.transform = "scaleX(1)"; // Olha para a direita
        isMoving = true;
    }

    // Limites da tela para o jogador não sumir nas bordas
    if (posX < 0) posX = 0;
    if (posX > 740) posX = 740;

    // Lógica do Pulo e Gravidade
    if (keys.space && !isJumping) {
        velocityY = currentProps.jumpForce;
        isJumping = true;
    }

    // Aplica gravidade se estiver no ar
    posY += velocityY;
    if (isJumping) {
        velocityY -= gravity;
    }

    // Detecção de colisão com o chão
    if (posY <= 0) {
        posY = 0;
        velocityY = 0;
        isJumping = false;
    }

    // Ativa/Desativa animação de passos se estiver andando no chão
    if (isMoving && !isJumping) {
        player.classList.add('running');
    } else {
        player.classList.remove('running');
    }

    // Atualiza a posição visual no HTML/CSS
    player.style.left = posX + 'px';
    player.style.bottom = (40 + posY) + 'px'; // 40px é a altura do chão

    requestAnimationFrame(updateGame); // Chama o próximo frame (Aprox. 60 FPS)
}

// Inicializa o laço do jogo
updateGame();