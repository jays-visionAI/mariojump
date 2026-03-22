// Game Scene - Main Gameplay
class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }
    
    init(data) {
        this.currentLevel = data.level || 1;
        this.timeLeft = 400;
        this.isPaused = false;
        this.isLevelComplete = false;
    }
    
    create() {
        // Set world bounds
        this.physics.world.setBounds(0, 0, 3200, GAME_HEIGHT);
        
        // Create background
        this.createBackground();
        
        // Create level
        this.createLevel();
        
        // Create player
        this.createPlayer();
        
        // Create enemies
        this.createEnemies();
        
        // Create items
        this.items = [];
        
        // Setup collisions
        this.setupCollisions();
        
        // Create HUD
        this.createHUD();
        
        // Setup camera
        this.cameras.main.setBounds(0, 0, 3200, GAME_HEIGHT);
        this.cameras.main.startFollow(this.player.sprite, true, 0.1, 0.1);
        
        // Timer
        this.time.addEvent({
            delay: 1000,
            callback: this.updateTimer,
            callbackScope: this,
            loop: true
        });
        
        // Pause key
        this.input.keyboard.on('keydown-P', () => {
            this.togglePause();
        });
        
        // Pause key (ESC)
        this.input.keyboard.on('keydown-ESC', () => {
            this.togglePause();
        });
        
        // Create control indicators
        this.createControlIndicators();
    }
    
    createControlIndicators() {
        // Container for control display (fixed to camera)
        this.controlContainer = this.add.container(GAME_WIDTH - 100, GAME_HEIGHT - 80);
        this.controlContainer.setScrollFactor(0);
        this.controlContainer.setDepth(100);
        
        // Background panel
        const panel = this.add.rectangle(0, 0, 180, 70, 0x000000, 0.7);
        panel.setOrigin(0.5);
        this.controlContainer.add(panel);
        
        // Title
        const title = this.add.text(0, -25, 'CONTROLS', {
            fontSize: '10px',
            fill: '#ffff00',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        this.controlContainer.add(title);
        
        // Left arrow
        this.leftArrow = this.add.text(-50, 5, '◀', {
            fontSize: '24px',
            fill: '#666666',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        this.controlContainer.add(this.leftArrow);
        
        // Right arrow
        this.rightArrow = this.add.text(-20, 5, '▶', {
            fontSize: '24px',
            fill: '#666666',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        this.controlContainer.add(this.rightArrow);
        
        // Jump button
        this.jumpButton = this.add.text(40, 5, 'JUMP', {
            fontSize: '14px',
            fill: '#666666',
            fontFamily: 'Arial',
            backgroundColor: '#333333',
            padding: { x: 8, y: 4 }
        }).setOrigin(0.5);
        this.controlContainer.add(this.jumpButton);
        
        // Key hints
        const hints = this.add.text(0, 28, '← → Move  |  SPACE/Z Jump', {
            fontSize: '8px',
            fill: '#aaaaaa',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        this.controlContainer.add(hints);
    }
    
    updateControlIndicators() {
        if (!this.player || !this.controlContainer) return;
        
        const cursors = this.player.cursors;
        const spaceKey = this.player.spaceKey;
        const zKey = this.player.zKey;
        
        // Update left arrow
        if (cursors && cursors.left.isDown) {
            this.leftArrow.setFill('#00ff00');
        } else {
            this.leftArrow.setFill('#666666');
        }
        
        // Update right arrow
        if (cursors && cursors.right.isDown) {
            this.rightArrow.setFill('#00ff00');
        } else {
            this.rightArrow.setFill('#666666');
        }
        
        // Update jump button
        if ((spaceKey && spaceKey.isDown) || (zKey && zKey.isDown) || (cursors && cursors.up.isDown)) {
            this.jumpButton.setFill('#00ff00');
            this.jumpButton.setBackgroundColor('#006600');
        } else {
            this.jumpButton.setFill('#666666');
            this.jumpButton.setBackgroundColor('#333333');
        }
    }
    
    update(time, delta) {
        // Update player
        if (this.player && !this.isPaused && !this.isLevelComplete) {
            this.player.update(time, delta);
        }
        
        // Update control indicators
        this.updateControlIndicators();
        
        // Update enemies
        if (this.enemies && !this.isPaused) {
            this.enemies.forEach(enemy => {
                if (enemy && enemy.update) {
                    enemy.update(time, delta);
                }
            });
        }
        
        // Update items
        if (this.items && !this.isPaused) {
            this.items.forEach(item => {
                if (item && item.update) {
                    item.update(time, delta);
                }
            });
        }
    }
    
    createBackground() {
        // Sky gradient
        const sky = this.add.rectangle(1600, GAME_HEIGHT / 2, 3200, GAME_HEIGHT, COLORS.SKY);
        sky.setScrollFactor(0.1);
        
        // Clouds
        for (let i = 0; i < 10; i++) {
            const cloud = this.add.ellipse(
                Phaser.Math.Between(100, 3100),
                Phaser.Math.Between(50, 150),
                Phaser.Math.Between(60, 120),
                Phaser.Math.Between(30, 50),
                0xffffff,
                0.8
            );
            cloud.setScrollFactor(0.2);
        }
        
        // Hills
        for (let i = 0; i < 8; i++) {
            const hill = this.add.ellipse(
                i * 400 + 200,
                GAME_HEIGHT - 50,
                Phaser.Math.Between(150, 300),
                Phaser.Math.Between(60, 100),
                0x00aa00,
                0.6
            );
            hill.setScrollFactor(0.3);
        }
    }
    
    createLevel() {
        this.platforms = this.physics.add.staticGroup();
        this.bricks = this.physics.add.staticGroup();
        this.questionBlocks = this.physics.add.staticGroup();
        this.pipes = this.physics.add.staticGroup();
        this.flagPole = null;
        
        // Ground
        for (let x = 0; x < 100; x++) {
            // Skip some tiles for gaps
            if ((x >= 69 && x <= 70) || (x >= 86 && x <= 87)) continue;
            
            this.platforms.create(x * 32 + 16, GAME_HEIGHT - 16, 'ground');
        }
        
        // Underground layer
        for (let x = 0; x < 100; x++) {
            if ((x >= 69 && x <= 70) || (x >= 86 && x <= 87)) continue;
            
            this.platforms.create(x * 32 + 16, GAME_HEIGHT + 16, 'ground');
        }
        
        // Question blocks
        const questionBlockPositions = [
            { x: 512, y: 280, item: ITEM_TYPE.COIN },
            { x: 672, y: 280, item: ITEM_TYPE.SUPER_MUSHROOM },
            { x: 704, y: 280, item: ITEM_TYPE.COIN },
            { x: 736, y: 280, item: ITEM_TYPE.COIN },
            { x: 704, y: 152, item: ITEM_TYPE.SUPER_MUSHROOM },
            { x: 1248, y: 280, item: ITEM_TYPE.COIN },
            { x: 1504, y: 280, item: ITEM_TYPE.FIRE_FLOWER },
            { x: 1792, y: 280, item: ITEM_TYPE.COIN },
            { x: 1824, y: 280, item: ITEM_TYPE.STAR },
            { x: 1856, y: 280, item: ITEM_TYPE.COIN },
            { x: 2208, y: 280, item: ITEM_TYPE.COIN },
            { x: 2560, y: 280, item: ITEM_TYPE.SUPER_MUSHROOM },
        ];
        
        questionBlockPositions.forEach(pos => {
            const block = this.questionBlocks.create(pos.x, pos.y, 'question');
            block.setData('item', pos.item);
            block.setData('hit', false);
        });
        
        // Bricks
        const brickPositions = [
            // First brick row
            { x: 544, y: 280 },
            { x: 576, y: 280 },
            { x: 608, y: 280 },
            { x: 640, y: 280 },
            // Second area
            { x: 672, y: 152 },
            { x: 736, y: 152 },
            // Stair bricks
            { x: 1280, y: 280 },
            { x: 1312, y: 280 },
            { x: 1344, y: 280 },
            { x: 1376, y: 280 },
            // More bricks
            { x: 1760, y: 280 },
            { x: 1888, y: 280 },
            { x: 1920, y: 280 },
            { x: 1952, y: 280 },
            // High bricks
            { x: 1792, y: 152 },
            { x: 1824, y: 152 },
            { x: 1856, y: 152 },
            { x: 1888, y: 152 },
        ];
        
        brickPositions.forEach(pos => {
            const brick = this.bricks.create(pos.x, pos.y, 'brick');
            brick.setData('breakable', true);
        });
        
        // Pipes
        const pipePositions = [
            { x: 896, y: GAME_HEIGHT - 64, height: 2 },
            { x: 1216, y: GAME_HEIGHT - 96, height: 3 },
            { x: 1600, y: GAME_HEIGHT - 64, height: 2 },
            { x: 1920, y: GAME_HEIGHT - 128, height: 4 },
            { x: 2272, y: GAME_HEIGHT - 64, height: 2 },
        ];
        
        pipePositions.forEach(pos => {
            // Pipe top
            const pipeTop = this.pipes.create(pos.x, pos.y, 'pipe_top');
            pipeTop.body.setSize(64, 32);
            
            // Pipe body
            for (let i = 1; i < pos.height; i++) {
                const pipeBody = this.pipes.create(pos.x, pos.y + i * 32, 'pipe_body');
                pipeBody.body.setSize(56, 32);
            }
        });
        
        // Stairs
        this.createStairs(2200, 4);
        this.createStairs(2400, 4, true);
        this.createStairs(2600, 5);
        this.createStairs(2800, 5, true);
        
        // Flag pole
        this.createFlagPole(2976);
    }
    
    createStairs(startX, height, reverse = false) {
        for (let row = 0; row < height; row++) {
            const numBlocks = reverse ? height - row : row + 1;
            for (let col = 0; col < numBlocks; col++) {
                const x = reverse ? startX + (height - row - 1) * 32 + col * 32 : startX + col * 32;
                const y = GAME_HEIGHT - 48 - row * 32;
                this.platforms.create(x, y, 'hard_brick');
            }
        }
    }
    
    createFlagPole(x) {
        // Pole
        for (let y = GAME_HEIGHT - 320; y < GAME_HEIGHT - 32; y += 32) {
            this.platforms.create(x, y, 'flag_pole');
        }
        
        // Flag
        this.flag = this.add.image(x - 16, GAME_HEIGHT - 320, 'flag');
        this.flag.setOrigin(1, 0);
        
        // Flag base
        this.platforms.create(x, GAME_HEIGHT - 32, 'ground');
        
        // Castle
        this.createCastle(x + 64);
    }
    
    createCastle(x) {
        // Castle base
        for (let i = 0; i < 5; i++) {
            this.platforms.create(x + i * 32, GAME_HEIGHT - 48, 'hard_brick');
            this.platforms.create(x + i * 32, GAME_HEIGHT - 80, 'hard_brick');
        }
        
        // Castle towers
        this.platforms.create(x + 32, GAME_HEIGHT - 112, 'hard_brick');
        this.platforms.create(x + 96, GAME_HEIGHT - 112, 'hard_brick');
        this.platforms.create(x + 64, GAME_HEIGHT - 144, 'hard_brick');
    }
    
    createPlayer() {
        this.player = new Player(this, 64, GAME_HEIGHT - 100);
    }
    
    createEnemies() {
        this.enemies = [];
        
        const enemyPositions = [
            { x: 704, y: GAME_HEIGHT - 64, type: ENEMY_TYPE.GOOMBA },
            { x: 1280, y: GAME_HEIGHT - 64, type: ENEMY_TYPE.GOOMBA },
            { x: 1344, y: GAME_HEIGHT - 64, type: ENEMY_TYPE.GOOMBA },
            { x: 1600, y: GAME_HEIGHT - 64, type: ENEMY_TYPE.KOOPA },
            { x: 1760, y: GAME_HEIGHT - 64, type: ENEMY_TYPE.GOOMBA },
            { x: 1824, y: GAME_HEIGHT - 64, type: ENEMY_TYPE.GOOMBA },
            { x: 2048, y: GAME_HEIGHT - 64, type: ENEMY_TYPE.KOOPA },
            { x: 2176, y: GAME_HEIGHT - 64, type: ENEMY_TYPE.GOOMBA },
            { x: 2432, y: GAME_HEIGHT - 64, type: ENEMY_TYPE.GOOMBA },
            { x: 2624, y: GAME_HEIGHT - 64, type: ENEMY_TYPE.KOOPA },
        ];
        
        enemyPositions.forEach(pos => {
            const enemy = new Enemy(this, pos.x, pos.y, pos.type);
            this.enemies.push(enemy);
        });
    }
    
    setupCollisions() {
        // Player vs platforms
        this.physics.add.collider(this.player.sprite, this.platforms);
        
        // Player vs bricks
        this.physics.add.collider(this.player.sprite, this.bricks, this.hitBrick, null, this);
        
        // Player vs question blocks
        this.physics.add.collider(this.player.sprite, this.questionBlocks, this.hitQuestionBlock, null, this);
        
        // Player vs pipes
        this.physics.add.collider(this.player.sprite, this.pipes);
        
        // Enemies vs platforms
        this.enemies.forEach(enemy => {
            this.physics.add.collider(enemy.sprite, this.platforms);
            this.physics.add.collider(enemy.sprite, this.bricks);
            this.physics.add.collider(enemy.sprite, this.pipes);
        });
        
        // Player vs enemies
        this.physics.add.overlap(
            this.player.sprite,
            this.enemies.map(e => e.sprite),
            this.handlePlayerEnemyCollision,
            null,
            this
        );
    }
    
    hitBrick(playerSprite, brick) {
        if (playerSprite.body.velocity.y < 0 && playerSprite.y > brick.y) {
            // Hit from below
            this.playSound('bump', 0.5);
            
            if (this.player.state !== PLAYER_STATE.SMALL && brick.getData('breakable')) {
                // Break the brick
                this.breakBrick(brick);
            } else {
                // Bump animation
                this.tweens.add({
                    targets: brick,
                    y: brick.y - 8,
                    duration: 50,
                    yoyo: true,
                    onComplete: () => {
                        brick.refreshBody();
                    }
                });
            }
        }
    }
    
    breakBrick(brick) {
        this.playSound('breakblock', 0.5);
        this.player.addScore(50);
        
        // Create particles
        for (let i = 0; i < 4; i++) {
            const particle = this.physics.add.sprite(
                brick.x + (i % 2) * 16 - 8,
                brick.y + Math.floor(i / 2) * 16 - 8,
                'brick_particle'
            );
            particle.setVelocity(
                (i % 2 === 0 ? -1 : 1) * Phaser.Math.Between(50, 100),
                Phaser.Math.Between(-200, -100)
            );
            particle.setGravityY(400);
            
            this.time.delayedCall(1000, () => {
                particle.destroy();
            });
        }
        
        brick.destroy();
    }
    
    hitQuestionBlock(playerSprite, block) {
        if (block.getData('hit')) return;
        
        if (playerSprite.body.velocity.y < 0 && playerSprite.y > block.y) {
            // Mark as hit
            block.setData('hit', true);
            
            // Change texture to empty block
            block.setTexture('empty_block');
            
            // Bump animation
            this.tweens.add({
                targets: block,
                y: block.y - 8,
                duration: 50,
                yoyo: true
            });
            
            // Spawn item
            const itemType = block.getData('item');
            if (itemType) {
                const item = new Item(this, block.x, block.y - 32, itemType);
                this.items.push(item);
                
                // Add collision for item
                this.physics.add.collider(item.sprite, this.platforms);
                this.physics.add.collider(item.sprite, this.bricks);
                this.physics.add.collider(item.sprite, this.pipes);
                
                // Player vs item overlap
                this.physics.add.overlap(
                    this.player.sprite,
                    item.sprite,
                    () => item.collect(this.player),
                    null,
                    this
                );
                
                // Item emerges
                item.emerge();
            }
        }
    }
    
    handlePlayerEnemyCollision(playerSprite, enemySprite) {
        if (!enemySprite || !enemySprite.parentEntity) return;
        
        const enemy = enemySprite.parentEntity;
        
        // Check if player is jumping on enemy
        if (playerSprite.body.velocity.y > 0 && playerSprite.y < enemySprite.y - 10) {
            // Stomp enemy
            if (enemy.stomp(this.player)) {
                playerSprite.setVelocityY(-200); // Bounce
                this.player.addScore(100);
            }
        } else if (enemy.type === ENEMY_TYPE.KOOPA && enemy.isShell && enemy.shellMoving) {
            // Player hit by moving shell
            this.player.takeDamage();
        } else if (enemy.isAlive && !enemy.isShell) {
            // Player takes damage
            this.player.takeDamage();
        }
    }
    
    createHUD() {
        // HUD background
        this.add.rectangle(GAME_WIDTH / 2, 24, GAME_WIDTH, 48, 0x000000, 0.7)
            .setScrollFactor(0);
        
        // Score
        this.scoreText = this.add.text(16, 8, 'SCORE: 0', {
            fontSize: '16px',
            fill: '#ffffff',
            fontFamily: 'Arial'
        }).setScrollFactor(0);
        
        // Coins
        this.coinText = this.add.text(16, 28, 'COINS: 0', {
            fontSize: '14px',
            fill: '#ffd700',
            fontFamily: 'Arial'
        }).setScrollFactor(0);
        
        // Lives
        this.livesText = this.add.text(GAME_WIDTH / 2, 8, 'LIVES: 3', {
            fontSize: '16px',
            fill: '#ff6600',
            fontFamily: 'Arial'
        }).setOrigin(0.5, 0).setScrollFactor(0);
        
        // Level
        this.levelText = this.add.text(GAME_WIDTH / 2, 28, `WORLD 1-${this.currentLevel}`, {
            fontSize: '14px',
            fill: '#ffffff',
            fontFamily: 'Arial'
        }).setOrigin(0.5, 0).setScrollFactor(0);
        
        // Timer
        this.timerText = this.add.text(GAME_WIDTH - 16, 8, 'TIME: 400', {
            fontSize: '16px',
            fill: '#ffffff',
            fontFamily: 'Arial'
        }).setOrigin(1, 0).setScrollFactor(0);
        
        // Player state
        this.stateText = this.add.text(GAME_WIDTH - 16, 28, 'SMALL', {
            fontSize: '14px',
            fill: '#00ff00',
            fontFamily: 'Arial'
        }).setOrigin(1, 0).setScrollFactor(0);
    }
    
    updateHUD() {
        this.scoreText.setText(`SCORE: ${this.player.score}`);
        this.coinText.setText(`COINS: ${this.player.coins}`);
        this.livesText.setText(`LIVES: ${this.player.lives}`);
        this.timerText.setText(`TIME: ${this.timeLeft}`);
        this.stateText.setText(this.player.state.toUpperCase());
    }
    
    updateTimer() {
        if (this.isPaused || this.isLevelComplete) return;
        
        this.timeLeft--;
        this.updateHUD();
        
        if (this.timeLeft <= 0) {
            this.player.die();
        }
    }
    
    togglePause() {
        this.isPaused = !this.isPaused;
        
        if (this.isPaused) {
            this.physics.pause();
            this.showPauseMenu();
        } else {
            this.physics.resume();
            if (this.pauseOverlay) {
                this.pauseOverlay.destroy();
            }
        }
    }
    
    showPauseMenu() {
        this.pauseOverlay = this.add.container(GAME_WIDTH / 2, GAME_HEIGHT / 2);
        this.pauseOverlay.setScrollFactor(0);
        this.pauseOverlay.setDepth(100);
        
        const bg = this.add.rectangle(0, 0, 300, 200, 0x000000, 0.8);
        const text = this.add.text(0, -40, 'PAUSED', {
            fontSize: '32px',
            fill: '#ffffff',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        const resumeText = this.add.text(0, 20, 'Press P or ESC to resume', {
            fontSize: '16px',
            fill: '#aaaaaa',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        const menuText = this.add.text(0, 60, 'Press M for main menu', {
            fontSize: '16px',
            fill: '#aaaaaa',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        this.pauseOverlay.add([bg, text, resumeText, menuText]);
        
        // Menu key
        this.input.keyboard.once('keydown-M', () => {
            if (this.isPaused) {
                this.scene.start('MenuScene');
            }
        });
    }
    
    handlePlayerDeath() {
        if (this.player.lives <= 0) {
            // Game Over
            this.scene.start('GameOverScene', {
                score: this.player.score,
                level: this.currentLevel,
                won: false
            });
        } else {
            // Respawn
            this.player.reset(64, GAME_HEIGHT - 100);
            this.cameras.main.flash(500);
        }
    }
    
    levelComplete() {
        if (this.isLevelComplete) return;
        
        this.isLevelComplete = true;
        this.physics.pause();
        
        // Calculate bonus
        const timeBonus = this.timeLeft * 50;
        this.player.addScore(timeBonus);
        
        // Save high score
        const highScore = localStorage.getItem('marioHighScore') || 0;
        if (this.player.score > highScore) {
            localStorage.setItem('marioHighScore', this.player.score);
        }
        
        // Show level complete
        this.time.delayedCall(1000, () => {
            this.scene.start('GameOverScene', {
                score: this.player.score,
                level: this.currentLevel,
                won: true,
                lives: this.player.lives,
                coins: this.player.coins
            });
        });
    }
    
    update(time, delta) {
        if (this.isPaused || this.isLevelComplete) return;
        
        // Update player
        this.player.update(time, delta);
        
        // Update enemies
        this.enemies.forEach(enemy => {
            if (enemy.sprite && enemy.sprite.active) {
                enemy.update(time, delta);
            }
        });
        
        // Update items
        this.items.forEach(item => {
            if (item.sprite && item.sprite.active && !item.isCollected) {
                item.update(time, delta);
            }
        });
        
        // Check flag collision
        if (this.player.sprite.x >= 2976 && !this.isLevelComplete) {
            this.levelComplete();
        }
    }
    
    playSound(soundName, volume = 1) {
        if (this.game.soundManager) {
            this.game.soundManager.play(soundName, { volume });
        }
    }
}
