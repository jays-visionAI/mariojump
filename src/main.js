// Main Game Entry Point
// Super Mario Bros - HTML5 Edition

// Wait for DOM to load
window.onload = function() {
    // Phaser Game Configuration
    const config = {
        type: Phaser.AUTO,
        width: GAME_WIDTH,
        height: GAME_HEIGHT,
        parent: 'game-container',
        backgroundColor: '#5c94fc',
        pixelArt: true,
        physics: {
            default: 'arcade',
            arcade: {
                gravity: { y: GRAVITY },
                debug: false // Set to true to see hitboxes
            }
        },
        scale: {
            mode: Phaser.Scale.FIT,
            autoCenter: Phaser.Scale.CENTER_BOTH,
            min: {
                width: 400,
                height: 240
            },
            max: {
                width: 1600,
                height: 960
            }
        },
        scene: [BootScene, MenuScene, GameScene, GameOverScene]
    };
    
    // Create game instance
    const game = new Phaser.Game(config);
    
    // Handle window focus/blur
    window.addEventListener('blur', () => {
        if (game.scene.isActive('GameScene')) {
            const gameScene = game.scene.getScene('GameScene');
            if (gameScene && !gameScene.isPaused) {
                gameScene.togglePause();
            }
        }
    });
    
    // Prevent context menu on right-click
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });
    
    // Handle keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Prevent default browser behavior for game keys
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
            e.preventDefault();
        }
    });
    
    console.log('🎮 Super Mario Bros - HTML5 Edition');
    console.log('Controls:');
    console.log('  ← → : Move');
    console.log('  SPACE/Z : Jump');
    console.log('  P/ESC : Pause');
    console.log('  M : Main Menu (when paused)');
};
