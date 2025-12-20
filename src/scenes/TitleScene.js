import { GAME_WIDTH, GAME_HEIGHT } from '../constants/index.js';
import { gameState } from '../state/gameState.js';
import { generatePrices } from '../utils/helpers.js';
import { UIComponents } from '../ui/UIComponents.js';

export class TitleScene extends Phaser.Scene {
    constructor() {
        super({ key: 'TitleScene' });
    }

    create() {
        this.ui = new UIComponents(this);

        // Background
        this.add.image(GAME_WIDTH / 2, GAME_HEIGHT / 2, 'background');

        // Animated grid background
        this.ui.createGrid(0xff006e, 0.1, 50);

        // Title with glow effect
        const title = this.add.text(GAME_WIDTH / 2, 180, 'STREET\nTRADER', {
            fontFamily: 'Orbitron',
            fontSize: '80px',
            fontWeight: '900',
            color: '#ff006e',
            align: 'center',
            lineSpacing: 10
        }).setOrigin(0.5);

        // Add glow
        title.setShadow(0, 0, '#ff006e', 20, true, true);

        // Subtitle
        this.add.text(GAME_WIDTH / 2, 320, 'Buy Low. Sell High. Survive.', {
            fontFamily: 'Share Tech Mono',
            fontSize: '24px',
            color: '#00f5d4'
        }).setOrigin(0.5);

        // Instructions
        const instructions = [
            '• Trade substances across 8 locations',
            '• Pay off your $5,500 debt in 30 days',
            '• Watch for market events & police',
            '• Maximize your profits to win'
        ];

        instructions.forEach((text, i) => {
            this.add.text(GAME_WIDTH / 2, 400 + i * 30, text, {
                fontFamily: 'Share Tech Mono',
                fontSize: '16px',
                color: '#888'
            }).setOrigin(0.5);
        });

        // Start button
        const startBtn = this.add.image(GAME_WIDTH / 2, 570, 'button')
            .setInteractive({ useHandCursor: true })
            .setScale(1.2);

        this.add.text(GAME_WIDTH / 2, 570, 'START GAME', {
            fontFamily: 'Orbitron',
            fontSize: '20px',
            fontWeight: '700',
            color: '#ff006e'
        }).setOrigin(0.5);

        startBtn.on('pointerover', () => {
            startBtn.setTint(0xff006e);
        });

        startBtn.on('pointerout', () => {
            startBtn.clearTint();
        });

        startBtn.on('pointerdown', () => {
            this.cameras.main.fade(500, 0, 0, 0);
            this.time.delayedCall(500, () => {
                this.resetGame();
                this.scene.start('GameScene');
            });
        });

        // Version
        this.add.text(GAME_WIDTH - 10, GAME_HEIGHT - 10, 'v1.0', {
            fontFamily: 'Share Tech Mono',
            fontSize: '12px',
            color: '#444'
        }).setOrigin(1);
    }

    resetGame() {
        gameState.reset();
        gameState.prices = generatePrices(gameState.location);
    }
}
