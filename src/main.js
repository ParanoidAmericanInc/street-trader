/**
 * Street Trader - Main Entry Point
 * A Dope Wars style trading game built with Phaser 3
 */

import { GAME_WIDTH, GAME_HEIGHT } from './constants/index.js';
import { BootScene, TitleScene, GameScene, MapScene, GameOverScene } from './scenes/index.js';

// Phaser Game Configuration
const config = {
    type: Phaser.AUTO,
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    parent: 'game-container',
    backgroundColor: '#0a0a1a',
    scene: [BootScene, TitleScene, GameScene, MapScene, GameOverScene],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    }
};

// Initialize the game
const game = new Phaser.Game(config);

// Export for debugging purposes
window.game = game;
