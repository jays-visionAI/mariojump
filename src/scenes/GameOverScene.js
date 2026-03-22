// Game Over Scene - End Screen
class GameOverScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameOverScene' });
    }
    
    init(data) {
        this.finalScore = data.score || 0;
        this.level = data.level || 1;
        this.won = data.won || false;
        this.lives = data.lives || 0;
        this.coins = data.coins || 0;
    }
    
    create() {
        const width = GAME_WIDTH;
        const height = GAME_HEIGHT;
        
        // Background
        this.add.rectangle(width / 2, height / 2, width, height, COLORS.BLACK);
        
        if (this.won) {
            this.createWinScreen();
        } else {
            this.createGameOverScreen();
        }
        
        // Input
        this.input.keyboard.once('keydown-SPACE', () => {
            this.restart();
        });
        
        this.input.keyboard.once('keydown-ENTER', () => {
            this.restart();
        });
        
        this.input.on('pointerdown', () => {
            this.restart();
        });
    }
    
    createWinScreen() {
        const width = GAME_WIDTH;
        
        // Title
        this.add.text(width / 2, 80, 'LEVEL COMPLETE!', {
            fontSize: '40px',
            fill: '#00ff00',
            fontFamily: 'Arial',
            fontStyle: 'bold',
            stroke: '#ffffff',
            strokeThickness: 2
        }).setOrigin(0.5);
        
        // World
        this.add.text(width / 2, 140, `WORLD 1-${this.level}`, {
            fontSize: '24px',
            fill: '#ffffff',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        // Stats box
        const statsY = 200;
        this.add.rectangle(width / 2, statsY + 60, 300, 150, 0x333333, 0.8);
        
        // Score
        this.add.text(width / 2 - 100, statsY, 'SCORE', {
            fontSize: '18px',
            fill: '#aaaaaa',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        this.add.text(width / 2 + 80, statsY, `${this.finalScore}`, {
            fontSize: '24px',
            fill: '#ffffff',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        // Coins
        this.add.text(width / 2 - 100, statsY + 40, 'COINS', {
            fontSize: '18px',
            fill: '#aaaaaa',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        this.add.text(width / 2 + 80, statsY + 40, `${this.coins}`, {
            fontSize: '24px',
            fill: '#ffd700',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        // Lives remaining
        this.add.text(width / 2 - 100, statsY + 80, 'LIVES', {
            fontSize: '18px',
            fill: '#aaaaaa',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        this.add.text(width / 2 + 80, statsY + 80, `${this.lives}`, {
            fontSize: '24px',
            fill: '#ff6600',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        // High score
        const highScore = localStorage.getItem('marioHighScore') || 0;
        const isNewHighScore = this.finalScore >= highScore;
        
        if (isNewHighScore) {
            const newHighText = this.add.text(width / 2, statsY + 130, 'NEW HIGH SCORE!', {
                fontSize: '20px',
                fill: '#ffff00',
                fontFamily: 'Arial',
                fontStyle: 'bold'
            }).setOrigin(0.5);
            
            this.tweens.add({
                targets: newHighText,
                scale: 1.1,
                duration: 300,
                yoyo: true,
                repeat: -1
            });
        }
        
        // Continue text
        const continueText = this.add.text(width / 2, 400, 'PRESS SPACE TO CONTINUE', {
            fontSize: '20px',
            fill: '#ffffff',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        this.tweens.add({
            targets: continueText,
            alpha: 0,
            duration: 500,
            yoyo: true,
            repeat: -1
        });
        
        // Fireworks effect
        this.createFireworks();
    }
    
    createGameOverScreen() {
        const width = GAME_WIDTH;
        const height = GAME_HEIGHT;
        
        // Title
        const gameOverText = this.add.text(width / 2, height / 2 - 80, 'GAME OVER', {
            fontSize: '56px',
            fill: '#ff0000',
            fontFamily: 'Arial',
            fontStyle: 'bold',
            stroke: '#000000',
            strokeThickness: 4
        }).setOrigin(0.5);
        
        // Shake animation
        this.tweens.add({
            targets: gameOverText,
            x: gameOverText.x + 5,
            duration: 50,
            yoyo: true,
            repeat: 5
        });
        
        // Score
        this.add.text(width / 2, height / 2, `FINAL SCORE: ${this.finalScore}`, {
            fontSize: '28px',
            fill: '#ffffff',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        // High score
        const highScore = localStorage.getItem('marioHighScore') || 0;
        this.add.text(width / 2, height / 2 + 50, `HIGH SCORE: ${highScore}`, {
            fontSize: '20px',
            fill: '#ffd700',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        // Retry text
        const retryText = this.add.text(width / 2, height / 2 + 120, 'PRESS SPACE TO RETRY', {
            fontSize: '20px',
            fill: '#ffffff',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        this.tweens.add({
            targets: retryText,
            alpha: 0,
            duration: 500,
            yoyo: true,
            repeat: -1
        });
        
        // Menu option
        this.add.text(width / 2, height / 2 + 160, 'Press M for Main Menu', {
            fontSize: '16px',
            fill: '#888888',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        this.input.keyboard.once('keydown-M', () => {
            this.scene.start('MenuScene');
        });
    }
    
    createFireworks() {
        const colors = [0xff0000, 0x00ff00, 0x0000ff, 0xffff00, 0xff00ff, 0x00ffff];
        
        for (let i = 0; i < 20; i++) {
            this.time.delayedCall(i * 300, () => {
                const x = Phaser.Math.Between(100, GAME_WIDTH - 100);
                const y = Phaser.Math.Between(50, 200);
                const color = Phaser.Math.RND.pick(colors);
                
                // Create particle effect
                for (let j = 0; j < 8; j++) {
                    const particle = this.add.circle(x, y, 4, color);
                    const angle = (j / 8) * Math.PI * 2;
                    const distance = Phaser.Math.Between(30, 60);
                    
                    this.tweens.add({
                        targets: particle,
                        x: x + Math.cos(angle) * distance,
                        y: y + Math.sin(angle) * distance,
                        alpha: 0,
                        scale: 0,
                        duration: 500,
                        onComplete: () => {
                            particle.destroy();
                        }
                    });
                }
            });
        }
    }
    
    restart() {
        if (this.won) {
            // Next level or back to menu
            const nextLevel = this.level + 1;
            if (nextLevel <= 3) {
                this.scene.start('GameScene', { level: nextLevel });
            } else {
                // All levels complete
                this.scene.start('MenuScene');
            }
        } else {
            // Restart from beginning
            this.scene.start('GameScene', { level: 1 });
        }
    }
}
