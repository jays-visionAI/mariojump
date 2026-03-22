// Player Class - Mario Character
class Player {
    constructor(scene, x, y) {
        this.scene = scene;
        this.x = x;
        this.y = y;
        this.state = PLAYER_STATE.SMALL;
        this.lives = 3;
        this.coins = 0;
        this.score = 0;
        this.isInvincible = false;
        this.invincibleTimer = 0;
        this.isDead = false;
        this.facingRight = true;
        
        // Create sprite
        this.sprite = scene.physics.add.sprite(x, y, 'mario_small');
        this.sprite.setBounce(0);
        this.sprite.setCollideWorldBounds(true);
        this.sprite.body.setSize(16, 24);
        this.sprite.body.setOffset(8, 8);
        this.sprite.setDepth(10);
        
        // Reference to player object
        this.sprite.parentEntity = this;
        
        // Input
        this.cursors = scene.input.keyboard.createCursorKeys();
        this.spaceKey = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        this.zKey = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);
    }
    
    update(time, delta) {
        if (this.isDead) return;
        
        // Movement
        this.handleMovement();
        
        // Jump
        this.handleJump();
        
        // Animation
        this.handleAnimation();
        
        // Invincibility timer
        if (this.isInvincible) {
            this.invincibleTimer -= delta;
            if (this.invincibleTimer <= 0) {
                this.isInvincible = false;
                this.sprite.setAlpha(1);
            } else {
                // Blink effect
                this.sprite.setAlpha(Math.sin(time * 0.02) > 0 ? 1 : 0.5);
            }
        }
        
        // Fall death
        if (this.sprite.y > GAME_HEIGHT + 50) {
            this.die();
        }
    }
    
    handleMovement() {
        const speed = PLAYER_SPEED;
        
        if (this.cursors.left.isDown) {
            this.sprite.setVelocityX(-speed);
            this.facingRight = false;
        } else if (this.cursors.right.isDown) {
            this.sprite.setVelocityX(speed);
            this.facingRight = true;
        } else {
            this.sprite.setVelocityX(0);
        }
    }
    
    handleJump() {
        const onGround = this.sprite.body.blocked.down || this.sprite.body.touching.down;
        
        if ((this.cursors.up.isDown || this.spaceKey.isDown || this.zKey.isDown) && onGround) {
            this.sprite.setVelocityY(PLAYER_JUMP);
            this.playSound('jump', 0.5);
        }
    }
    
    handleAnimation() {
        const velocity = this.sprite.body.velocity.x;
        const onGround = this.sprite.body.blocked.down || this.sprite.body.touching.down;
        
        let animKey = 'mario_small_idle';
        
        if (this.state === PLAYER_STATE.BIG || this.state === PLAYER_STATE.FIRE) {
            animKey = 'mario_big_idle';
        }
        
        if (!onGround) {
            animKey = this.state === PLAYER_STATE.SMALL ? 'mario_small_jump' : 'mario_big_jump';
        } else if (velocity !== 0) {
            animKey = this.state === PLAYER_STATE.SMALL ? 'mario_small_run' : 'mario_big_run';
        }
        
        this.sprite.anims.play(animKey, true);
        this.sprite.setFlipX(!this.facingRight);
    }
    
    powerUp(type) {
        if (this.isDead) return;
        
        if (type === ITEM_TYPE.SUPER_MUSHROOM && this.state === PLAYER_STATE.SMALL) {
            this.state = PLAYER_STATE.BIG;
            this.sprite.setTexture('mario_big');
            this.sprite.body.setSize(16, 32);
            this.sprite.body.setOffset(8, 0);
            this.playSound('powerup', 0.5);
            this.addScore(1000);
        } else if (type === ITEM_TYPE.FIRE_FLOWER) {
            if (this.state === PLAYER_STATE.SMALL) {
                this.state = PLAYER_STATE.BIG;
                this.sprite.setTexture('mario_big');
                this.sprite.body.setSize(16, 32);
                this.sprite.body.setOffset(8, 0);
            }
            this.state = PLAYER_STATE.FIRE;
            this.playSound('powerup', 0.5);
            this.addScore(1000);
        } else if (type === ITEM_TYPE.STAR) {
            this.isInvincible = true;
            this.invincibleTimer = 10000; // 10 seconds
            this.playSound('powerup', 0.5);
            this.addScore(1000);
        } else if (type === ITEM_TYPE.COIN) {
            this.coins++;
            this.addScore(200);
            this.playSound('coin', 0.5);
            
            // Extra life at 100 coins
            if (this.coins >= 100) {
                this.coins -= 100;
                this.lives++;
                this.playSound('1up', 0.5);
            }
        }
        
        this.scene.updateHUD();
    }
    
    takeDamage() {
        if (this.isInvincible || this.isDead) return;
        
        if (this.state === PLAYER_STATE.BIG || this.state === PLAYER_STATE.FIRE) {
            // Shrink
            this.state = PLAYER_STATE.SMALL;
            this.sprite.setTexture('mario_small');
            this.sprite.body.setSize(16, 24);
            this.sprite.body.setOffset(8, 8);
            this.isInvincible = true;
            this.invincibleTimer = 2000;
            this.playSound('pipe', 0.5);
        } else {
            this.die();
        }
    }
    
    die() {
        if (this.isDead) return;
        
        this.isDead = true;
        this.lives--;
        this.sprite.setVelocity(0, 0);
        this.sprite.body.allowGravity = false;
        
        this.playSound('die', 0.5);
        
        // Death animation
        this.scene.tweens.add({
            targets: this.sprite,
            y: this.sprite.y - 100,
            duration: 300,
            ease: 'Power1',
            onComplete: () => {
                this.scene.tweens.add({
                    targets: this.sprite,
                    y: GAME_HEIGHT + 100,
                    duration: 800,
                    ease: 'Power2',
                    onComplete: () => {
                        this.scene.handlePlayerDeath();
                    }
                });
            }
        });
    }
    
    addScore(points) {
        this.score += points;
        this.scene.updateHUD();
    }
    
    playSound(soundName, volume = 1) {
        if (this.scene.game.soundManager) {
            this.scene.game.soundManager.play(soundName, { volume });
        }
    }
    
    reset(x, y) {
        this.x = x;
        this.y = y;
        this.state = PLAYER_STATE.SMALL;
        this.isDead = false;
        this.isInvincible = false;
        this.invincibleTimer = 0;
        
        this.sprite.setPosition(x, y);
        this.sprite.setTexture('mario_small');
        this.sprite.setVelocity(0, 0);
        this.sprite.body.allowGravity = true;
        this.sprite.setAlpha(1);
        this.sprite.body.setSize(16, 24);
        this.sprite.body.setOffset(8, 8);
    }
}
