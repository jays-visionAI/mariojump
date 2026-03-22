// Game Constants
const GAME_WIDTH = 800;
const GAME_HEIGHT = 480;
const TILE_SIZE = 32;

// Physics
const GRAVITY = 800;
const PLAYER_SPEED = 200;
const PLAYER_JUMP = -400;
const ENEMY_SPEED = 60;

// Colors (NES-style palette)
const COLORS = {
    SKY: 0x5c94fc,
    GROUND: 0x804000,
    BRICK: 0xc84c0c,
    QUESTION_BLOCK: 0xffa500,
    PIPE: 0x00a800,
    MARIO_RED: 0xe52521,
    MARIO_SKIN: 0xfca044,
    GOOMBA_BROWN: 0x8b4513,
    COIN_GOLD: 0xffd700,
    WHITE: 0xffffff,
    BLACK: 0x000000
};

// Game States
const GAME_STATE = {
    MENU: 'menu',
    PLAYING: 'playing',
    PAUSED: 'paused',
    GAME_OVER: 'gameover',
    LEVEL_COMPLETE: 'levelcomplete'
};

// Player States
const PLAYER_STATE = {
    SMALL: 'small',
    BIG: 'big',
    FIRE: 'fire',
    STAR: 'star'
};

// Enemy Types
const ENEMY_TYPE = {
    GOOMBA: 'goomba',
    KOOPA: 'koopa'
};

// Item Types
const ITEM_TYPE = {
    SUPER_MUSHROOM: 'super_mushroom',
    FIRE_FLOWER: 'fire_flower',
    STAR: 'star',
    COIN: 'coin'
};

// Block Types
const BLOCK_TYPE = {
    EMPTY: 0,
    GROUND: 1,
    BRICK: 2,
    QUESTION: 3,
    PIPE_TOP_LEFT: 4,
    PIPE_TOP_RIGHT: 5,
    PIPE_BODY_LEFT: 6,
    PIPE_BODY_RIGHT: 7,
    FLAG_POLE: 8,
    FLAG_TOP: 9,
    HARD_BRICK: 10
};
