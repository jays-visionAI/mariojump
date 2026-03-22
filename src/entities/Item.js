// Item Class - Mushrooms, Flowers, Stars, Coins
class Item {
    constructor(scene, x, y, type = ITEM_TYPE.COIN) {
        this.scene = scene;
        this.type = type;
        this.isCollected = false;
        this.isEmerging = false;
        this.direction = 1;
        
        // Create sprite based on type
        const textureKey = this.getTextureKey();
        this.sprite = scene.physics.add.sprite(x, y, textureKey);
        this.sprite.setBounce(0);
        this.sprite.setDepth(8);
        
        // Reference to item object
        this.sprite.parentEntity = this;
        
        // Setup based on type
        this.setupItem();
    }
    
    getTextureKey() {
        switch (this.type) {
            case ITEM_TYPE.SUPER_MUSHROOM:
                return 'super_mushroom';
            case ITEM_TYPE.FIRE_FLOWER:
                return 'fire_flower';
            case ITEM_TYPE.STAR:
                return 'star';
            case ITEM_TYPE.COIN:
            default:
                return 'coin';
        }
    }
    
    setupItem() {
        switch (this.type) {
            case ITEM_TYPE.SUPER_MUSHROOM:
                this.sprite.body.setSize(24, 24);
                this.sprite.body.setOffset(4, 8);
                this.sprite.setVelocityX(100);
                this.playSound('powerup_appear', 0.5);
                break;
                
            case ITEM_TYPE.FIRE_FLOWER:
                this.sprite.body.setSize(24, 24);
                this.sprite.body.setOffset(4, 8);
                this.sprite.body.allowGravity = false;
                this.playSound('powerup_appear', 0.5);
                break;
                
            case ITEM_TYPE.STAR:
                this.sprite.body.setSize(24, 24);
                this.sprite.body.setOffset(4, 8);
                this.sprite.setVelocityX(120);
                this.playSound('powerup_appear', 0.5);
                break;
                
            case ITEM_TYPE.COIN:
            default:
                this.sprite.body.setSize(24, 24);
                this.sprite.body.setOffset(4, 8);
                this.sprite.body.allowGravity = false;
                break;
        }
    }
    
    update(time, delta) {
        if (this.isCollected) return;
        
        // Animation
        this.handleAnimation();
        
        // Movement for moving items
        if (this.type === ITEM_TYPE.SUPER_MUSHROOM || this.type === ITEM_TYPE.STAR) {
            // Turn around at walls
            if (this.sprite.body.blocked.left) {
                this.direction = 1;
                this.sprite.setVelocityX(this.direction * 100);
            } else if (this.sprite.body.blocked.right) {
                this.direction = -1;
                this.sprite.setVelocityX(this.direction * 100);
            }
            
            // Star bounces
            if (this.type === ITEM_TYPE.STAR) {
                if (this.sprite.body.blocked.down) {
                    this.sprite.setVelocityY(-300);
                }
            }
        }
        
        // Fall death
        if (this.sprite.y > GAME_HEIGHT + 50) {
            this.destroy();
        }
    }
    
    handleAnimation() {
        switch (this.type) {
            case ITEM_TYPE.SUPER_MUSHROOM:
                // No animation needed
                break;
            case ITEM_TYPE.FIRE_FLOWER:
                this.sprite.anims.play('fire_flower_anim', true);
                break;
            case ITEM_TYPE.STAR:
                this.sprite.anims.play('star_spin', true);
                break;
            case ITEM_TYPE.COIN:
                this.sprite.anims.play('coin_spin', true);
                break;
        }
    }
    
    collect(player) {
        if (this.isCollected) return;
        
        this.isCollected = true;
        player.powerUp(this.type);
        
        // Collection animation
        if (this.type === ITEM_TYPE.COIN) {
            // Coin jumps up
            this.sprite.body.allowGravity = true;
            this.sprite.setVelocityY(-200);
            this.scene.tweens.add({
                targets: this.sprite,
                alpha: 0,
                y: this.sprite.y - 50,
                duration: 300,
                onComplete: () => {
                    this.destroy();
                }
            });
        } else {
            // Other items disappear
            this.scene.tweens.add({
                targets: this.sprite,
                alpha: 0,
                scale: 0,
                duration: 200,
                onComplete: () => {
                    this.destroy();
                }
            });
        }
    }
    
    emerge() {
        if (this.type === ITEM_TYPE.COIN) {
            // Coin emerges from block
            this.scene.tweens.add({
                targets: this.sprite,
                y: this.sprite.y - 40,
                duration: 200,
                ease: 'Power1',
                onComplete: () => {
                    this.collect(this.scene.player);
                }
            });
        } else {
            // Mushroom/Flower/Star emerges
            this.isEmerging = true;
            this.sprite.body.allowGravity = false;
            this.sprite.setVelocity(0, 0);
            
            this.scene.tweens.add({
                targets: this.sprite,
                y: this.sprite.y - 32,
                duration: 300,
                ease: 'Power1',
                onComplete: () => {
                    this.isEmerging = false;
                    this.sprite.body.allowGravity = true;
                    this.setupItem();
                }
            });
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
