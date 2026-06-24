const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// A simple game object example (a square player)
let player = {
    x: 50,
    y: 180,
    size: 40,
    color: '#00ffcc'
};

// The Game Loop
function update() {
    // 1. Clear the canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 2. Draw the player
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.size, player.size);

    // 3. Move player slightly just to see it move
    player.x += 1;
    if (player.x > canvas.width) player.x = -player.size;

    // 4. Call the next frame
    requestAnimationFrame(update);
}

// Start the game
update();
