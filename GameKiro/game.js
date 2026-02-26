// Game constants
const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;
const GRAVITY = 0.5;
const JUMP_POWER = -12;
const MOVE_SPEED = 5;
const FRICTION = 0.8;
const PLAYER_SIZE = 40;
const MAX_PARTICLES = 500;

// Game state
let canvas, ctx;
let player;
let platforms = [];
let collectibles = [];
let particles = [];
let camera = { x: 0, y: 0 };
let score = 0;
let lives = 3;
let gameRunning = true;
let keys = {};
let playerImage = new Image();
let imageLoaded = false;

// Initialize game
function init() {
    canvas = document.getElementById('gameCanvas');
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;
    ctx = canvas.getContext('2d');

    // Load player sprite
    playerImage.src = 'kiro-logo.png';
    playerImage.onload = () => {
        imageLoaded = true;
    };

    // Create player
    player = {
        x: 100,
        y: 100,
        width: PLAYER_SIZE,
        height: PLAYER_SIZE,
        velocityX: 0,
        velocityY: 0,
        onGround: false,
        facingRight: true
    };

    // Create level
    createLevel();

    // Event listeners
    document.addEventListener('keydown', (e) => {
        keys[e.key] = true;
        if (e.key === ' ' && player.onGround) {
            player.velocityY = JUMP_POWER;
            player.onGround = false;
        }
    });

    document.addEventListener('keyup', (e) => {
        keys[e.key] = false;
    });

    document.getElementById('restartBtn').addEventListener('click', restart);
    document.getElementById('nextLevelBtn').addEventListener('click', nextLevel);

    // Start game loop
    gameLoop();
}

function createLevel() {
    platforms = [
        // Ground platforms
        { x: 0, y: 550, width: 300, height: 50 },
        { x: 400, y: 550, width: 300, height: 50 },
        { x: 800, y: 550, width: 400, height: 50 },
        
        // Mid-level platforms
        { x: 250, y: 450, width: 150, height: 20 },
        { x: 500, y: 400, width: 150, height: 20 },
        { x: 750, y: 350, width: 150, height: 20 },
        { x: 1000, y: 400, width: 150, height: 20 },
        
        // Upper platforms
        { x: 350, y: 250, width: 150, height: 20 },
        { x: 650, y: 200, width: 150, height: 20 },
        { x: 950, y: 250, width: 150, height: 20 },
        
        // Final platform
        { x: 1200, y: 450, width: 200, height: 20 },
        { x: 1400, y: 550, width: 200, height: 50 }
    ];

    collectibles = [
        { x: 150, y: 500, width: 20, height: 20, collected: false },
        { x: 320, y: 410, width: 20, height: 20, collected: false },
        { x: 575, y: 360, width: 20, height: 20, collected: false },
        { x: 825, y: 310, width: 20, height: 20, collected: false },
        { x: 725, y: 160, width: 20, height: 20, collected: false },
        { x: 1275, y: 410, width: 20, height: 20, collected: false }
    ];
}

function gameLoop() {
    if (!gameRunning) return;

    update();
    render();
    requestAnimationFrame(gameLoop);
}

function update() {
    // Player movement
    if (keys['ArrowLeft'] || keys['a']) {
        player.velocityX = -MOVE_SPEED;
        player.facingRight = false;
    } else if (keys['ArrowRight'] || keys['d']) {
        player.velocityX = MOVE_SPEED;
        player.facingRight = true;
    } else {
        player.velocityX *= FRICTION;
    }

    // Apply gravity
    player.velocityY += GRAVITY;

    // Update position
    player.x += player.velocityX;
    player.y += player.velocityY;

    // Check platform collisions
    player.onGround = false;
    
    for (let platform of platforms) {
        if (checkCollision(player, platform)) {
            // Landing on top
            if (player.velocityY > 0 && player.y + player.height - player.velocityY <= platform.y) {
                player.y = platform.y - player.height;
                player.velocityY = 0;
                player.onGround = true;
            }
            // Hitting from below
            else if (player.velocityY < 0 && player.y - player.velocityY >= platform.y + platform.height) {
                player.y = platform.y + platform.height;
                player.velocityY = 0;
            }
            // Side collisions
            else if (player.velocityX > 0) {
                player.x = platform.x - player.width;
                player.velocityX = 0;
            } else if (player.velocityX < 0) {
                player.x = platform.x + platform.width;
                player.velocityX = 0;
            }
        }
    }

    // Check collectible collisions
    for (let collectible of collectibles) {
        if (!collectible.collected && checkCollision(player, collectible)) {
            collectible.collected = true;
            score += 10;
            updateScore();
        }
    }

    // Check if player fell off
    if (player.y > CANVAS_HEIGHT + 100) {
        loseLife();
    }

    // Update camera
    camera.x = player.x - CANVAS_WIDTH / 3;
    camera.y = Math.max(0, player.y - CANVAS_HEIGHT / 2);

    // Check level completion
    if (player.x > 1500 && player.onGround) {
        levelComplete();
    }

    // Update particles
    updateParticles();
}

function render() {
    // Clear canvas
    ctx.fillStyle = '#87CEEB';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Save context for camera
    ctx.save();
    ctx.translate(-camera.x, -camera.y);

    // Draw platforms
    ctx.fillStyle = '#8B4513';
    for (let platform of platforms) {
        ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
        // Platform top (grass)
        ctx.fillStyle = '#228B22';
        ctx.fillRect(platform.x, platform.y, platform.width, 5);
        ctx.fillStyle = '#8B4513';
    }

    // Draw collectibles
    for (let collectible of collectibles) {
        if (!collectible.collected) {
            ctx.fillStyle = '#FFD700';
            ctx.beginPath();
            ctx.arc(
                collectible.x + collectible.width / 2,
                collectible.y + collectible.height / 2,
                collectible.width / 2,
                0,
                Math.PI * 2
            );
            ctx.fill();
            
            // Star effect
            ctx.fillStyle = '#FFA500';
            ctx.beginPath();
            ctx.arc(
                collectible.x + collectible.width / 2,
                collectible.y + collectible.height / 2,
                collectible.width / 4,
                0,
                Math.PI * 2
            );
            ctx.fill();
        }
    }

    // Draw player
    if (imageLoaded) {
        ctx.save();
        if (!player.facingRight) {
            ctx.translate(player.x + player.width, player.y);
            ctx.scale(-1, 1);
            ctx.drawImage(playerImage, 0, 0, player.width, player.height);
        } else {
            ctx.drawImage(playerImage, player.x, player.y, player.width, player.height);
        }
        ctx.restore();
    } else {
        // Fallback rectangle if image not loaded
        ctx.fillStyle = '#790ECB';
        ctx.fillRect(player.x, player.y, player.width, player.height);
    }

    // Draw particles
    renderParticles();

    ctx.restore();
}

function checkCollision(rect1, rect2) {
    return rect1.x < rect2.x + rect2.width &&
           rect1.x + rect1.width > rect2.x &&
           rect1.y < rect2.y + rect2.height &&
           rect1.y + rect1.height > rect2.y;
}

// Particle System Functions

/**
 * Creates a new particle with specified properties
 * @param {number} x - X position
 * @param {number} y - Y position
 * @param {number} velocityX - Horizontal velocity
 * @param {number} velocityY - Vertical velocity
 * @param {number} lifespan - Maximum lifespan in frames
 * @param {string} color - Particle color
 * @param {number} size - Particle size
 * @param {string} type - Particle type (trail, explosion, sparkle, confetti)
 * @returns {object} Particle object
 */
function createParticle(x, y, velocityX, velocityY, lifespan, color, size, type) {
    const particle = {
        x: x,
        y: y,
        velocityX: velocityX,
        velocityY: velocityY,
        lifespan: lifespan,
        maxLifespan: lifespan,
        color: color,
        size: size,
        type: type,
        opacity: 1.0
    };
    
    particles.push(particle);
    
    // Enforce max particle limit - remove oldest particles first
    while (particles.length > MAX_PARTICLES) {
        particles.shift();
    }
    
    return particle;
}

/**
 * Updates all active particles
 * Updates position, lifespan, and opacity for each particle
 */
function updateParticles() {
    for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        
        // Update position
        particle.x += particle.velocityX;
        particle.y += particle.velocityY;
        
        // Decrease lifespan
        particle.lifespan--;
        
        // Calculate opacity based on remaining lifespan (linear fade)
        particle.opacity = particle.lifespan / particle.maxLifespan;
        
        // Remove expired particles
        if (particle.lifespan <= 0) {
            particles.splice(i, 1);
        }
    }
}

/**
 * Renders all active particles on the canvas
 */
function renderParticles() {
    for (let particle of particles) {
        ctx.save();
        
        // Set opacity
        ctx.globalAlpha = particle.opacity;
        
        // Draw particle
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
}

function updateScore() {
    document.getElementById('score').textContent = score;
}

function updateLives() {
    document.getElementById('lives').textContent = lives;
}

function loseLife() {
    lives--;
    updateLives();
    
    if (lives <= 0) {
        gameOver();
    } else {
        // Respawn player
        player.x = 100;
        player.y = 100;
        player.velocityX = 0;
        player.velocityY = 0;
    }
}

function gameOver() {
    gameRunning = false;
    document.getElementById('finalScore').textContent = score;
    document.getElementById('gameOver').classList.remove('hidden');
}

function levelComplete() {
    gameRunning = false;
    document.getElementById('completeScore').textContent = score;
    document.getElementById('levelComplete').classList.remove('hidden');
}

function restart() {
    document.getElementById('gameOver').classList.add('hidden');
    score = 0;
    lives = 3;
    updateScore();
    updateLives();
    player.x = 100;
    player.y = 100;
    player.velocityX = 0;
    player.velocityY = 0;
    createLevel();
    gameRunning = true;
    gameLoop();
}

function nextLevel() {
    document.getElementById('levelComplete').classList.add('hidden');
    // For now, just restart - can add more levels later
    restart();
}

// Start the game
init();
