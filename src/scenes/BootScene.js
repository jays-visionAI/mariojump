// Boot Scene - Load all game assets
class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }
    
    preload() {
        // Create loading bar
        this.createLoadingBar();
        
        // Generate placeholder graphics
        this.generateSprites();
        
        // Load audio (using Web Audio API for generated sounds)
        this.generateSounds();
    }
    
    createLoadingBar() {
        const width = GAME_WIDTH;
        const height = GAME_HEIGHT;
        
        // Background
        this.add.rectangle(width / 2, height / 2, width, height, COLORS.BLACK);
        
        // Loading text
        const loadingText = this.add.text(width / 2, height / 2 - 50, 'Loading...', {
            fontSize: '32px',
            fill: '#ffffff',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        // Progress bar background
        this.add.rectangle(width / 2, height / 2, 400, 30, 0x333333);
        
        // Progress bar
        this.progressBar = this.add.rectangle(width / 2 - 195, height / 2, 0, 20, COLORS.MARIO_RED);
        this.progressBar.setOrigin(0, 0.5);
        
        // Update progress
        this.load.on('progress', (value) => {
            this.progressBar.width = 390 * value;
        });
    }
    
    generateSprites() {
        // Mario Small
        this.generateMarioSmall();
        
        // Mario Big
        this.generateMarioBig();
        
        // Enemies
        this.generateGoomba();
        this.generateKoopa();
        
        // Items
        this.generateItems();
        
        // Tiles
        this.generateTiles();
        
        // Particles
        this.generateParticles();
    }
    
    generateMarioSmall() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        
        // Idle frame
        graphics.clear();
        graphics.fillStyle(COLORS.MARIO_RED);
        graphics.fillRect(8, 0, 16, 8); // Hat
        graphics.fillStyle(COLORS.MARIO_SKIN);
        graphics.fillRect(8, 8, 16, 8); // Face
        graphics.fillStyle(COLORS.MARIO_RED);
        graphics.fillRect(4, 16, 24, 8); // Body
        graphics.fillStyle(0x0000aa);
        graphics.fillRect(4, 24, 8, 8); // Left leg
        graphics.fillRect(20, 24, 8, 8); // Right leg
        graphics.generateTexture('mario_small', 32, 32);
        
        // Run animation frames
        for (let i = 0; i < 3; i++) {
            graphics.clear();
            graphics.fillStyle(COLORS.MARIO_RED);
            graphics.fillRect(8, 0, 16, 8);
            graphics.fillStyle(COLORS.MARIO_SKIN);
            graphics.fillRect(8, 8, 16, 8);
            graphics.fillStyle(COLORS.MARIO_RED);
            graphics.fillRect(4, 16, 24, 8);
            graphics.fillStyle(0x0000aa);
            if (i === 0) {
                graphics.fillRect(4, 24, 8, 8);
                graphics.fillRect(16, 24, 12, 8);
            } else if (i === 1) {
                graphics.fillRect(8, 24, 16, 8);
            } else {
                graphics.fillRect(4, 24, 12, 8);
                graphics.fillRect(20, 24, 8, 8);
            }
            graphics.generateTexture('mario_small_run_' + i, 32, 32);
        }
        
        // Jump frame
        graphics.clear();
        graphics.fillStyle(COLORS.MARIO_RED);
        graphics.fillRect(8, 0, 16, 8);
        graphics.fillStyle(COLORS.MARIO_SKIN);
        graphics.fillRect(8, 8, 16, 8);
        graphics.fillStyle(COLORS.MARIO_RED);
        graphics.fillRect(4, 16, 24, 8);
        graphics.fillStyle(0x0000aa);
        graphics.fillRect(0, 20, 12, 8);
        graphics.fillRect(20, 24, 12, 8);
        graphics.generateTexture('mario_small_jump', 32, 32);
        
        graphics.destroy();
    }
    
    generateMarioBig() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        
        // Idle frame
        graphics.clear();
        graphics.fillStyle(COLORS.MARIO_RED);
        graphics.fillRect(8, 0, 16, 8); // Hat
        graphics.fillStyle(COLORS.MARIO_SKIN);
        graphics.fillRect(8, 8, 16, 12); // Face
        graphics.fillStyle(COLORS.MARIO_RED);
        graphics.fillRect(4, 20, 24, 12); // Body
        graphics.fillStyle(0x0000aa);
        graphics.fillRect(4, 32, 8, 8); // Left leg
        graphics.fillRect(20, 32, 8, 8); // Right leg
        graphics.generateTexture('mario_big', 32, 40);
        
        // Run frames
        for (let i = 0; i < 3; i++) {
            graphics.clear();
            graphics.fillStyle(COLORS.MARIO_RED);
            graphics.fillRect(8, 0, 16, 8);
            graphics.fillStyle(COLORS.MARIO_SKIN);
            graphics.fillRect(8, 8, 16, 12);
            graphics.fillStyle(COLORS.MARIO_RED);
            graphics.fillRect(4, 20, 24, 12);
            graphics.fillStyle(0x0000aa);
            if (i === 0) {
                graphics.fillRect(4, 32, 8, 8);
                graphics.fillRect(16, 32, 12, 8);
            } else if (i === 1) {
                graphics.fillRect(8, 32, 16, 8);
            } else {
                graphics.fillRect(4, 32, 12, 8);
                graphics.fillRect(20, 32, 8, 8);
            }
            graphics.generateTexture('mario_big_run_' + i, 32, 40);
        }
        
        // Jump frame
        graphics.clear();
        graphics.fillStyle(COLORS.MARIO_RED);
        graphics.fillRect(8, 0, 16, 8);
        graphics.fillStyle(COLORS.MARIO_SKIN);
        graphics.fillRect(8, 8, 16, 12);
        graphics.fillStyle(COLORS.MARIO_RED);
        graphics.fillRect(4, 20, 24, 12);
        graphics.fillStyle(0x0000aa);
        graphics.fillRect(0, 28, 12, 8);
        graphics.fillRect(20, 32, 12, 8);
        graphics.generateTexture('mario_big_jump', 32, 40);
        
        graphics.destroy();
    }
    
    generateGoomba() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        
        // Walk frame 1
        graphics.clear();
        graphics.fillStyle(COLORS.GOOMBA_BROWN);
        graphics.fillRect(4, 0, 24, 16); // Head
        graphics.fillRect(0, 16, 32, 8); // Body
        graphics.fillStyle(0x000000);
        graphics.fillRect(8, 8, 4, 4); // Left eye
        graphics.fillRect(20, 8, 4, 4); // Right eye
        graphics.fillRect(0, 24, 8, 8); // Left foot
        graphics.fillRect(24, 24, 8, 8); // Right foot
        graphics.generateTexture('goomba_0', 32, 32);
        
        // Walk frame 2
        graphics.clear();
        graphics.fillStyle(COLORS.GOOMBA_BROWN);
        graphics.fillRect(4, 0, 24, 16);
        graphics.fillRect(0, 16, 32, 8);
        graphics.fillStyle(0x000000);
        graphics.fillRect(8, 8, 4, 4);
        graphics.fillRect(20, 8, 4, 4);
        graphics.fillRect(4, 24, 8, 8);
        graphics.fillRect(20, 24, 8, 8);
        graphics.generateTexture('goomba_1', 32, 32);
        
        // Squish frame
        graphics.clear();
        graphics.fillStyle(COLORS.GOOMBA_BROWN);
        graphics.fillRect(0, 24, 32, 8);
        graphics.generateTexture('goomba_squish', 32, 32);
        
        graphics.destroy();
    }
    
    generateKoopa() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        
        // Walk frame 1
        graphics.clear();
        graphics.fillStyle(0x00aa00);
        graphics.fillRect(8, 0, 16, 16); // Head
        graphics.fillRect(4, 16, 24, 16); // Shell
        graphics.fillStyle(COLORS.MARIO_SKIN);
        graphics.fillRect(0, 8, 8, 8); // Left arm
        graphics.fillRect(24, 8, 8, 8); // Right arm
        graphics.fillRect(4, 32, 8, 8); // Left foot
        graphics.fillRect(20, 32, 8, 8); // Right foot
        graphics.fillStyle(0x000000);
        graphics.fillRect(12, 8, 4, 4); // Eye
        graphics.generateTexture('koopa_0', 32, 40);
        
        // Walk frame 2
        graphics.clear();
        graphics.fillStyle(0x00aa00);
        graphics.fillRect(8, 0, 16, 16);
        graphics.fillRect(4, 16, 24, 16);
        graphics.fillStyle(COLORS.MARIO_SKIN);
        graphics.fillRect(0, 8, 8, 8);
        graphics.fillRect(24, 8, 8, 8);
        graphics.fillRect(8, 32, 8, 8);
        graphics.fillRect(16, 32, 8, 8);
        graphics.fillStyle(0x000000);
        graphics.fillRect(12, 8, 4, 4);
        graphics.generateTexture('koopa_1', 32, 40);
        
        // Shell
        graphics.clear();
        graphics.fillStyle(0x00aa00);
        graphics.fillRect(4, 0, 24, 24);
        graphics.fillStyle(0xffffaa);
        graphics.fillRect(8, 4, 16, 16);
        graphics.generateTexture('koopa_shell', 32, 24);
        
        graphics.destroy();
    }
    
    generateItems() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        
        // Super Mushroom
        graphics.clear();
        graphics.fillStyle(COLORS.MARIO_RED);
        graphics.fillRect(4, 0, 24, 12);
        graphics.fillStyle(COLORS.WHITE);
        graphics.fillRect(8, 4, 4, 4);
        graphics.fillRect(20, 4, 4, 4);
        graphics.fillStyle(0xf5deb3);
        graphics.fillRect(8, 12, 16, 12);
        graphics.generateTexture('super_mushroom', 32, 24);
        
        // Fire Flower
        graphics.clear();
        graphics.fillStyle(0x00aa00);
        graphics.fillRect(12, 16, 8, 12);
        graphics.fillStyle(0xff6600);
        graphics.fillRect(8, 0, 16, 16);
        graphics.fillStyle(0xffff00);
        graphics.fillRect(12, 4, 8, 8);
        graphics.generateTexture('fire_flower', 32, 28);
        
        // Star
        graphics.clear();
        graphics.fillStyle(0xffff00);
        // Draw star shape
        graphics.fillRect(12, 0, 8, 8);
        graphics.fillRect(4, 8, 24, 8);
        graphics.fillRect(8, 16, 16, 8);
        graphics.fillRect(4, 24, 8, 8);
        graphics.fillRect(20, 24, 8, 8);
        graphics.generateTexture('star', 32, 32);
        
        // Coin
        graphics.clear();
        graphics.fillStyle(COLORS.COIN_GOLD);
        graphics.fillRect(8, 4, 16, 24);
        graphics.fillStyle(0xffaa00);
        graphics.fillRect(12, 8, 8, 16);
        graphics.generateTexture('coin', 32, 32);
        
        graphics.destroy();
    }
    
    generateTiles() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        
        // Ground tile
        graphics.clear();
        graphics.fillStyle(COLORS.GROUND);
        graphics.fillRect(0, 0, 32, 32);
        graphics.fillStyle(0x603000);
        graphics.fillRect(0, 0, 32, 4);
        graphics.fillRect(0, 0, 4, 32);
        graphics.generateTexture('ground', 32, 32);
        
        // Brick
        graphics.clear();
        graphics.fillStyle(COLORS.BRICK);
        graphics.fillRect(0, 0, 32, 32);
        graphics.fillStyle(0x803000);
        graphics.fillRect(0, 0, 32, 2);
        graphics.fillRect(0, 16, 32, 2);
        graphics.fillRect(0, 0, 2, 32);
        graphics.fillRect(16, 0, 2, 16);
        graphics.fillRect(16, 18, 2, 16);
        graphics.generateTexture('brick', 32, 32);
        
        // Question block
        graphics.clear();
        graphics.fillStyle(COLORS.QUESTION_BLOCK);
        graphics.fillRect(0, 0, 32, 32);
        graphics.fillStyle(0xcc8800);
        graphics.fillRect(2, 2, 28, 28);
        graphics.fillStyle(COLORS.WHITE);
        // Draw question mark
        graphics.fillRect(12, 6, 8, 4);
        graphics.fillRect(16, 10, 4, 8);
        graphics.fillRect(12, 14, 4, 4);
        graphics.fillRect(12, 22, 4, 4);
        graphics.generateTexture('question', 32, 32);
        
        // Empty block
        graphics.clear();
        graphics.fillStyle(0x666666);
        graphics.fillRect(0, 0, 32, 32);
        graphics.fillStyle(0x444444);
        graphics.fillRect(2, 2, 28, 28);
        graphics.generateTexture('empty_block', 32, 32);
        
        // Hard brick (unbreakable)
        graphics.clear();
        graphics.fillStyle(0x888888);
        graphics.fillRect(0, 0, 32, 32);
        graphics.fillStyle(0x666666);
        graphics.fillRect(0, 0, 32, 4);
        graphics.fillRect(0, 16, 32, 4);
        graphics.fillRect(0, 0, 4, 32);
        graphics.fillRect(16, 0, 4, 16);
        graphics.fillRect(16, 20, 4, 12);
        graphics.generateTexture('hard_brick', 32, 32);
        
        // Pipe
        graphics.clear();
        graphics.fillStyle(COLORS.PIPE);
        graphics.fillRect(0, 0, 64, 32);
        graphics.fillStyle(0x00cc00);
        graphics.fillRect(4, 0, 8, 32);
        graphics.fillRect(52, 0, 8, 32);
        graphics.fillStyle(0x006600);
        graphics.fillRect(28, 0, 8, 32);
        graphics.generateTexture('pipe_top', 64, 32);
        
        graphics.clear();
        graphics.fillStyle(COLORS.PIPE);
        graphics.fillRect(4, 0, 56, 32);
        graphics.fillStyle(0x00cc00);
        graphics.fillRect(8, 0, 8, 32);
        graphics.fillRect(48, 0, 8, 32);
        graphics.fillStyle(0x006600);
        graphics.fillRect(28, 0, 8, 32);
        graphics.generateTexture('pipe_body', 64, 32);
        
        // Flag pole
        graphics.clear();
        graphics.fillStyle(0x00aa00);
        graphics.fillRect(14, 0, 4, 32);
        graphics.generateTexture('flag_pole', 32, 32);
        
        // Flag
        graphics.clear();
        graphics.fillStyle(0x00ff00);
        graphics.fillRect(0, 0, 32, 24);
        graphics.fillStyle(COLORS.WHITE);
        graphics.fillRect(8, 4, 16, 16);
        graphics.generateTexture('flag', 32, 24);
        
        graphics.destroy();
    }
    
    generateParticles() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });
        
        // Brick particle
        graphics.clear();
        graphics.fillStyle(COLORS.BRICK);
        graphics.fillRect(0, 0, 8, 8);
        graphics.generateTexture('brick_particle', 8, 8);
        
        // Coin particle
        graphics.clear();
        graphics.fillStyle(COLORS.COIN_GOLD);
        graphics.fillRect(0, 0, 4, 4);
        graphics.generateTexture('coin_particle', 4, 4);
        
        graphics.destroy();
    }
    
    generateSounds() {
        // Create audio context and sound manager
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Sound definitions: [frequency, duration, type, volume]
        const soundDefs = {
            jump: [[400, 0.1, 'square', 0.3]],
            coin: [[800, 0.08, 'sine', 0.3], [1000, 0.08, 'sine', 0.3]],
            stomp: [[200, 0.1, 'square', 0.3]],
            powerup: [[600, 0.1, 'sine', 0.3], [800, 0.1, 'sine', 0.3], [1000, 0.15, 'sine', 0.3]],
            powerup_appear: [[500, 0.15, 'triangle', 0.3]],
            kick: [[300, 0.1, 'square', 0.3]],
            die: [[150, 0.15, 'sawtooth', 0.3], [100, 0.15, 'sawtooth', 0.3], [80, 0.2, 'sawtooth', 0.3]],
            pipe: [[350, 0.1, 'triangle', 0.3]],
            '1up': [[700, 0.1, 'sine', 0.3], [900, 0.1, 'sine', 0.3], [1100, 0.15, 'sine', 0.3]],
            breakblock: [[250, 0.1, 'square', 0.3], [200, 0.1, 'square', 0.3]],
            bump: [[180, 0.08, 'square', 0.2]]
        };
        
        // Create sound manager and store in game registry
        this.game.soundManager = {
            audioContext: audioContext,
            soundDefs: soundDefs,
            
            play: function(soundName, options = {}) {
                const volume = options.volume || 1;
                const defs = this.soundDefs[soundName];
                
                if (!defs) {
                    console.warn('Sound not found:', soundName);
                    return;
                }
                
                // Resume audio context if suspended (browser autoplay policy)
                if (this.audioContext.state === 'suspended') {
                    this.audioContext.resume();
                }
                
                let startTime = this.audioContext.currentTime;
                
                defs.forEach((def, index) => {
                    const [freq, dur, type, vol] = def;
                    const oscillator = this.audioContext.createOscillator();
                    const gainNode = this.audioContext.createGain();
                    
                    oscillator.connect(gainNode);
                    gainNode.connect(this.audioContext.destination);
                    
                    oscillator.type = type;
                    oscillator.frequency.value = freq;
                    
                    const adjustedVol = vol * volume;
                    gainNode.gain.setValueAtTime(adjustedVol, startTime);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + dur);
                    
                    oscillator.start(startTime);
                    oscillator.stop(startTime + dur);
                    
                    startTime += dur * 0.5; // Slight overlap for multi-tone sounds
                });
            }
        };
    }
    
    create() {
        // Create animations
        this.createAnimations();
        
        // Start menu scene
        this.scene.start('MenuScene');
    }
    
    createAnimations() {
        // Mario Small animations
        this.anims.create({
            key: 'mario_small_idle',
            frames: [{ key: 'mario_small' }],
            frameRate: 1,
            repeat: -1
        });
        
        this.anims.create({
            key: 'mario_small_run',
            frames: [
                { key: 'mario_small_run_0' },
                { key: 'mario_small_run_1' },
                { key: 'mario_small_run_2' }
            ],
            frameRate: 10,
            repeat: -1
        });
        
        this.anims.create({
            key: 'mario_small_jump',
            frames: [{ key: 'mario_small_jump' }],
            frameRate: 1,
            repeat: -1
        });
        
        // Mario Big animations
        this.anims.create({
            key: 'mario_big_idle',
            frames: [{ key: 'mario_big' }],
            frameRate: 1,
            repeat: -1
        });
        
        this.anims.create({
            key: 'mario_big_run',
            frames: [
                { key: 'mario_big_run_0' },
                { key: 'mario_big_run_1' },
                { key: 'mario_big_run_2' }
            ],
            frameRate: 10,
            repeat: -1
        });
        
        this.anims.create({
            key: 'mario_big_jump',
            frames: [{ key: 'mario_big_jump' }],
            frameRate: 1,
            repeat: -1
        });
        
        // Goomba animations
        this.anims.create({
            key: 'goomba_walk',
            frames: [
                { key: 'goomba_0' },
                { key: 'goomba_1' }
            ],
            frameRate: 5,
            repeat: -1
        });
        
        this.anims.create({
            key: 'goomba_squish',
            frames: [{ key: 'goomba_squish' }],
            frameRate: 1,
            repeat: 0
        });
        
        // Koopa animations
        this.anims.create({
            key: 'koopa_walk',
            frames: [
                { key: 'koopa_0' },
                { key: 'koopa_1' }
            ],
            frameRate: 5,
            repeat: -1
        });
        
        this.anims.create({
            key: 'koopa_shell',
            frames: [{ key: 'koopa_shell' }],
            frameRate: 1,
            repeat: -1
        });
        
        // Item animations
        this.anims.create({
            key: 'coin_spin',
            frames: [{ key: 'coin' }],
            frameRate: 10,
            repeat: -1
        });
        
        this.anims.create({
            key: 'fire_flower_anim',
            frames: [{ key: 'fire_flower' }],
            frameRate: 5,
            repeat: -1
        });
        
        this.anims.create({
            key: 'star_spin',
            frames: [{ key: 'star' }],
            frameRate: 10,
            repeat: -1
        });
    }
}
