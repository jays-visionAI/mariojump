// Enemy Class - Goomba and Koopa
class Enemy {
    constructor(scene, x, y, type = ENEMY_TYPE.GOOMBA) {
        this.scene = scene;
        this.type = type;
        this.isAlive = true;
        this.isShell = false;
        this.shellMoving = false;
        this.direction = -1; // -1 left, 1 right
        this.speed = ENEMY_SPEED;
        
        // Create sprite based on type
        const textureKey = type === ENEMY_TYPE.GOOMBA ? 'goomba' : 'koopa';
        this.sprite = scene.physics.add.sprite(x, y, textureKey);
        this.sprite.setBounce(0);
        this.sprite.body.setSize(24, 24);
        this.sprite.body.setOffset(4, 8);
        this.sprite.setDepth(5);
        
        // Reference to enemy object
        this.sprite.parentEntity = this;
        
        // Start moving
        this.sprite.setVelocityX(this.direction * this.speed);
    }
    
    update(time, delta) {
        if (!this.isAlive) return;
        
        // Handle shell state for Koopa
        if (this.type === ENEMY_TYPE.KOOPA && this.isShell) {
            if (this.shellMoving) {
                // Shell moving fast
                this.sprite.setVelocityX(this.direction * 300);
            } else {
                // Shell stationary
                this.sprite.setVelocityX(0);
            }
        }
        
        // Turn around at edges
        if (this.sprite.body.blocked.left) {
            this.direction = 1;
            this.sprite.setVelocityX(this.direction * this.speed);
        } else if (this.sprite.body.blocked.right) {
            this.direction = -1;
            this.sprite.setVelocityX(this.direction * this.speed);
        }
        
        // Animation
        this.handleAnimation();
        
        // Fall death
        if (this.sprite.y > GAME_HEIGHT + 50) {
            this.destroy();
        }
    }
    
    handleAnimation() {
        if (this.type === ENEMY_TYPE.GOOMBA) {
            this.sprite.anims.play('goomba_walk', true);
            this.sprite.setFlipX(this.direction > 0);
        } else if (this.type === ENEMY_TYPE.KOOPA) {
            if (this.isShell) {
                this.sprite.anims.play('koopa_shell', true);
            } else {
                this.sprite.anims.play('koopa_walk', true);
                this.sprite.setFlipX(this.direction > 0);
            }
        }
    }
    
    stomp(player) {
        if (!this.isAlive) return false;
        
        if (this.type === ENEMY_TYPE.GOOMBA) {
            // Goomba dies immediately
            this.die();
            return true;
        } else if (this.type === ENEMY_TYPE.KOOPA) {
            if (this.isShell && this.shellMoving) {
                // Stop the shell
                this.shellMoving = false;
                this.playSound('stomp', 0.5);
                return true;
            } else if (this.isShell) {
                // Kick the shell
                this.shellMoving = true;
                this.direction = player.sprite.x < this.sprite.x ? 1 : -1;
                this.playSound('kick', 0.5);
                return true;
            } else {
                // Turn into shell
                this.isShell = true;
                this.sprite.setTexture('koopa_shell');
                this.sprite.body.setSize(24, 20);
                this.sprite.body.setOffset(4, 12);
                this.playSound('stomp', 0.5);
                return true;
            }
        }
        
        return false;
    }
    
    die() {
        if (!this.isAlive) return;
        
        this.isAlive = false;
        this.playSound('stomp', 0.5);
        
        // Squish animation
        this.sprite.setVelocity(0, 0);
        this.sprite.body.allowGravity = false;
        
        if (this.type === ENEMY_TYPE.GOOMBA) {
            this.sprite.anims.play('goomba_squish');
        }
        
        // Remove after delay
        this.scene.time.delayedCall(500, () => {
            this.destroy();
        });
    }
    
    kickShell(direction) {
        if (this.type === ENEMY_TYPE.KOOPA && this.isShell && !this.shellMoving) {
            this.shellMoving = true;
            this.direction = direction;
            this.playSound('kick', 0.5);
        }
    }
    
    destroy() {
        if (this.sprite) {
            this.sprite.destroy();
            this.sprite = null;
        }
    }
    
    playSound(soundName, volume = 1) {
        if (this.scene.game.soundManager) {
            this.scene.game.soundManager.play(soundName, { volume });
        }
    }
}
