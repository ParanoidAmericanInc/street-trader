import { GAME_WIDTH, GAME_HEIGHT, TOTAL_DAYS } from '../constants/index.js';
import { gameState } from '../state/gameState.js';
import { formatCash } from '../utils/helpers.js';
import { UIComponents } from '../ui/UIComponents.js';

export class GameOverScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameOverScene' });
    }

    create() {
        this.ui = new UIComponents(this);

        this.add.image(GAME_WIDTH / 2, GAME_HEIGHT / 2, 'background');
        this.ui.createGrid();

        const won = gameState.won;
        const netWorth = gameState.getNetWorth();

        // Result title
        this.add.text(GAME_WIDTH / 2, 150, won ? 'YOU WIN!' : 'GAME OVER', {
            fontFamily: 'Orbitron',
            fontSize: '64px',
            fontWeight: '900',
            color: won ? '#00f5d4' : '#ff006e'
        }).setOrigin(0.5).setShadow(0, 0, won ? '#00f5d4' : '#ff006e', 20, true, true);

        // Subtitle
        this.add.text(GAME_WIDTH / 2, 220, won ?
            'You paid off your debt and made it out!' :
            'The loan sharks caught up with you...', {
            fontFamily: 'Share Tech Mono',
            fontSize: '20px',
            color: '#888'
        }).setOrigin(0.5);

        // Stats
        const stats = [
            ['Final Cash', formatCash(gameState.cash)],
            ['Remaining Debt', formatCash(gameState.debt)],
            ['Net Worth', formatCash(netWorth)],
            ['Days Survived', `${gameState.day - 1}/${TOTAL_DAYS}`]
        ];

        stats.forEach(([label, value], i) => {
            this.add.text(GAME_WIDTH / 2 - 100, 300 + i * 40, label, {
                fontFamily: 'Share Tech Mono',
                fontSize: '18px',
                color: '#888'
            });
            this.add.text(GAME_WIDTH / 2 + 100, 300 + i * 40, value, {
                fontFamily: 'Orbitron',
                fontSize: '18px',
                fontWeight: '700',
                color: '#fff'
            }).setOrigin(1, 0);
        });

        // Score
        const score = Math.max(0, netWorth + (won ? 10000 : 0));
        this.add.text(GAME_WIDTH / 2, 500, `FINAL SCORE: ${score.toLocaleString()}`, {
            fontFamily: 'Orbitron',
            fontSize: '32px',
            fontWeight: '700',
            color: '#fee440'
        }).setOrigin(0.5);

        // Play again button
        const playAgainBtn = this.add.image(GAME_WIDTH / 2, 580, 'button')
            .setInteractive({ useHandCursor: true })
            .setScale(1.2);

        this.add.text(GAME_WIDTH / 2, 580, 'PLAY AGAIN', {
            fontFamily: 'Orbitron',
            fontSize: '20px',
            fontWeight: '700',
            color: '#ff006e'
        }).setOrigin(0.5);

        playAgainBtn.on('pointerover', () => playAgainBtn.setTint(0xff006e));
        playAgainBtn.on('pointerout', () => playAgainBtn.clearTint());
        playAgainBtn.on('pointerdown', () => {
            this.cameras.main.fade(500, 0, 0, 0);
            this.time.delayedCall(500, () => {
                this.scene.start('TitleScene');
            });
        });
    }
}
