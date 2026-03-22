// Menu Scene - Title Screen
class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }
    
    create() {
        const width = GAME_WIDTH;
        const height = GAME_HEIGHT;
        
        // Background
        this.add.rectangle(width / 2, height / 2, width, height, COLORS.BLACK);
        
        // Title
        this.add.text(width / 2, 100, 'SUPER MARIO BROS', {
            fontSize: '48px',
            fill: '#ff0000',
            fontFamily: 'Arial',
            fontStyle: 'bold',
            stroke: '#ffffff',
            strokeThickness: 4
        }).setOrigin(0.5);
        
        // Subtitle
        this.add.text(width / 2, 160, 'HTML5 Edition', {
            fontSize: '20px',
            fill: '#ffffff',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        // Mario sprite
        const mario = this.add.image(width / 2, 240, 'mario_big');
        mario.setScale(3);
        
        // Blinking start text
        const startText = this.add.text(width / 2, 340, 'PRESS SPACE OR ENTER TO START', {
            fontSize: '24px',
            fill: '#ffffff',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        this.tweens.add({
            targets: startText,
            alpha: 0,
            duration: 500,
            yoyo: true,
            repeat: -1
        });
        
        // Controls info
        this.add.text(width / 2, 400, 'CONTROLS', {
            fontSize: '18px',
            fill: '#ffaa00',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        this.add.text(width / 2, 430, '← → : Move    SPACE/Z : Jump', {
            fontSize: '16px',
            fill: '#ffffff',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        // High score
        const highScore = localStorage.getItem('marioHighScore') || 0;
        this.add.text(width / 2, 460, `HIGH SCORE: ${highScore}`, {
            fontSize: '16px',
            fill: '#ffff00',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        // Input
        this.input.keyboard.once('keydown-SPACE', () => {
            this.startGame();
        });
        
        this.input.keyboard.once('keydown-ENTER', () => {
            this.startGame();
        });
        
        // Touch/click support
        this.input.on('pointerdown', () => {
            this.startGame();
        });
        
        // Animate Mario
        this.tweens.add({
            targets: mario,
            y: 235,
            duration: 500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }
    
    startGame() {
        this.scene.start('GameScene', { level: 1 });
    }
}
