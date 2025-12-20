import { GAME_WIDTH, GAME_HEIGHT } from '../constants/index.js';

/**
 * UI Component factory for creating consistent, properly-hitboxed UI elements
 */
export class UIComponents {
    constructor(scene) {
        this.scene = scene;
    }

    /**
     * Create a small button (e.g., BUY/SELL buttons)
     * FIXED: Hitbox now properly centered on button
     */
    createSmallButton(x, y, text, color, callback) {
        const width = 70;
        const height = 24;
        const container = this.scene.add.container(x, y);

        const bg = this.scene.add.graphics();
        bg.fillStyle(0x1a1a2e);
        bg.fillRoundedRect(-width/2, -height/2, width, height, 4);
        bg.lineStyle(1, color);
        bg.strokeRoundedRect(-width/2, -height/2, width, height, 4);

        const label = this.scene.add.text(0, 0, text, {
            fontFamily: 'Share Tech Mono',
            fontSize: '12px',
            color: '#' + color.toString(16).padStart(6, '0')
        }).setOrigin(0.5);

        container.add([bg, label]);
        container.setSize(width, height);
        container.setInteractive({ useHandCursor: true });

        container.on('pointerover', () => {
            bg.clear();
            bg.fillStyle(color, 0.2);
            bg.fillRoundedRect(-width/2, -height/2, width, height, 4);
            bg.lineStyle(2, color);
            bg.strokeRoundedRect(-width/2, -height/2, width, height, 4);
        });

        container.on('pointerout', () => {
            bg.clear();
            bg.fillStyle(0x1a1a2e);
            bg.fillRoundedRect(-width/2, -height/2, width, height, 4);
            bg.lineStyle(1, color);
            bg.strokeRoundedRect(-width/2, -height/2, width, height, 4);
        });

        container.on('pointerdown', callback);

        return container;
    }

    /**
     * Create an action button with icon (e.g., TRAVEL, PAY DEBT)
     * FIXED: Hitbox now properly aligned with visual button
     */
    createActionButton(x, y, text, icon, color, callback) {
        const width = 120;
        const height = 50;
        const container = this.scene.add.container(x, y);

        const bg = this.scene.add.graphics();
        bg.fillStyle(0x1a1a2e);
        bg.fillRoundedRect(-width/2, -height/2, width, height, 8);
        bg.lineStyle(2, color);
        bg.strokeRoundedRect(-width/2, -height/2, width, height, 8);

        const iconText = this.scene.add.text(-width/2 + 15, 0, icon, {
            fontSize: '20px'
        }).setOrigin(0, 0.5);

        const label = this.scene.add.text(-width/2 + 45, 0, text, {
            fontFamily: 'Orbitron',
            fontSize: '12px',
            fontWeight: '700',
            color: '#' + color.toString(16).padStart(6, '0')
        }).setOrigin(0, 0.5);

        container.add([bg, iconText, label]);
        container.setSize(width, height);
        container.setInteractive({ useHandCursor: true });

        container.on('pointerover', () => {
            bg.clear();
            bg.fillStyle(color, 0.2);
            bg.fillRoundedRect(-width/2, -height/2, width, height, 8);
            bg.lineStyle(2, color);
            bg.strokeRoundedRect(-width/2, -height/2, width, height, 8);
        });

        container.on('pointerout', () => {
            bg.clear();
            bg.fillStyle(0x1a1a2e);
            bg.fillRoundedRect(-width/2, -height/2, width, height, 8);
            bg.lineStyle(2, color);
            bg.strokeRoundedRect(-width/2, -height/2, width, height, 8);
        });

        container.on('pointerdown', callback);

        return container;
    }

    /**
     * Create a modal button (CONFIRM, CANCEL, etc.)
     * FIXED: Centered hitbox
     */
    createModalButton(x, y, text, color, callback) {
        const width = 100;
        const height = 36;
        const container = this.scene.add.container(x, y);

        const bg = this.scene.add.graphics();
        bg.fillStyle(0x1a1a2e);
        bg.fillRoundedRect(-width/2, -height/2, width, height, 6);
        bg.lineStyle(2, color);
        bg.strokeRoundedRect(-width/2, -height/2, width, height, 6);

        const label = this.scene.add.text(0, 0, text, {
            fontFamily: 'Orbitron',
            fontSize: '14px',
            fontWeight: '700',
            color: '#' + color.toString(16).padStart(6, '0')
        }).setOrigin(0.5);

        container.add([bg, label]);
        container.setSize(width, height);
        container.setInteractive({ useHandCursor: true });

        container.on('pointerover', () => {
            bg.clear();
            bg.fillStyle(color, 0.3);
            bg.fillRoundedRect(-width/2, -height/2, width, height, 6);
            bg.lineStyle(2, color);
            bg.strokeRoundedRect(-width/2, -height/2, width, height, 6);
        });

        container.on('pointerout', () => {
            bg.clear();
            bg.fillStyle(0x1a1a2e);
            bg.fillRoundedRect(-width/2, -height/2, width, height, 6);
            bg.lineStyle(2, color);
            bg.strokeRoundedRect(-width/2, -height/2, width, height, 6);
        });

        container.on('pointerdown', callback);

        return container;
    }

    /**
     * Create an amount adjustment button (+1, -1, +10, -10)
     * FIXED: Proper hitbox centering
     */
    createAmountButton(x, y, label, onPress) {
        const width = 50;
        const height = 40;
        const container = this.scene.add.container(x, y);

        const bg = this.scene.add.graphics();
        bg.fillStyle(0x1a1a2e);
        bg.fillRoundedRect(-width/2, -height/2, width, height, 5);
        bg.lineStyle(2, 0x666666);
        bg.strokeRoundedRect(-width/2, -height/2, width, height, 5);

        const text = this.scene.add.text(0, 0, label, {
            fontFamily: 'Orbitron',
            fontSize: '18px',
            color: '#fff'
        }).setOrigin(0.5);

        container.add([bg, text]);
        container.setSize(width, height);
        container.setInteractive({ useHandCursor: true });

        container.on('pointerdown', onPress);

        container.on('pointerover', () => {
            bg.clear();
            bg.fillStyle(0x2a2a3e);
            bg.fillRoundedRect(-width/2, -height/2, width, height, 5);
            bg.lineStyle(2, 0x888888);
            bg.strokeRoundedRect(-width/2, -height/2, width, height, 5);
        });

        container.on('pointerout', () => {
            bg.clear();
            bg.fillStyle(0x1a1a2e);
            bg.fillRoundedRect(-width/2, -height/2, width, height, 5);
            bg.lineStyle(2, 0x666666);
            bg.strokeRoundedRect(-width/2, -height/2, width, height, 5);
        });

        return container;
    }

    /**
     * Create a preset amount button for debt/borrow modals
     */
    createPresetButton(x, y, amount, color, onPress) {
        const width = 60;
        const height = 24;
        const container = this.scene.add.container(x, y);

        const bg = this.scene.add.graphics();
        bg.fillStyle(0x1a1a2e);
        bg.fillRoundedRect(-width/2, -height/2, width, height, 4);
        bg.lineStyle(1, color);
        bg.strokeRoundedRect(-width/2, -height/2, width, height, 4);

        const label = this.scene.add.text(0, 0, amount, {
            fontFamily: 'Share Tech Mono',
            fontSize: '11px',
            color: '#' + color.toString(16).padStart(6, '0')
        }).setOrigin(0.5);

        container.add([bg, label]);
        container.setSize(width, height);
        container.setInteractive({ useHandCursor: true });

        container.on('pointerdown', onPress);

        container.on('pointerover', () => {
            bg.clear();
            bg.fillStyle(color, 0.2);
            bg.fillRoundedRect(-width/2, -height/2, width, height, 4);
            bg.lineStyle(2, color);
            bg.strokeRoundedRect(-width/2, -height/2, width, height, 4);
        });

        container.on('pointerout', () => {
            bg.clear();
            bg.fillStyle(0x1a1a2e);
            bg.fillRoundedRect(-width/2, -height/2, width, height, 4);
            bg.lineStyle(1, color);
            bg.strokeRoundedRect(-width/2, -height/2, width, height, 4);
        });

        return container;
    }

    /**
     * Create a back button
     */
    createBackButton(x, y, callback) {
        const width = 120;
        const height = 40;
        const container = this.scene.add.container(x, y);

        const bg = this.scene.add.graphics();
        bg.fillStyle(0x1a1a2e);
        bg.fillRoundedRect(-width/2, -height/2, width, height, 8);
        bg.lineStyle(2, 0x666666);
        bg.strokeRoundedRect(-width/2, -height/2, width, height, 8);

        const label = this.scene.add.text(0, 0, '← BACK', {
            fontFamily: 'Orbitron',
            fontSize: '16px',
            color: '#888'
        }).setOrigin(0.5);

        container.add([bg, label]);
        container.setSize(width, height);
        container.setInteractive({ useHandCursor: true });

        container.on('pointerover', () => {
            label.setColor('#fff');
            bg.clear();
            bg.fillStyle(0x2a2a3e);
            bg.fillRoundedRect(-width/2, -height/2, width, height, 8);
            bg.lineStyle(2, 0x888888);
            bg.strokeRoundedRect(-width/2, -height/2, width, height, 8);
        });

        container.on('pointerout', () => {
            label.setColor('#888');
            bg.clear();
            bg.fillStyle(0x1a1a2e);
            bg.fillRoundedRect(-width/2, -height/2, width, height, 8);
            bg.lineStyle(2, 0x666666);
            bg.strokeRoundedRect(-width/2, -height/2, width, height, 8);
        });

        container.on('pointerdown', callback);

        return container;
    }

    /**
     * Show a notification message
     */
    showNotification(message, color) {
        const notification = this.scene.add.text(GAME_WIDTH / 2, 100, message, {
            fontFamily: 'Orbitron',
            fontSize: '18px',
            fontWeight: '700',
            color: color,
            backgroundColor: '#0a0a1a',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5).setAlpha(0);

        this.scene.tweens.add({
            targets: notification,
            alpha: 1,
            y: 120,
            duration: 300,
            ease: 'Back.out',
            yoyo: true,
            hold: 1500,
            onComplete: () => notification.destroy()
        });
    }

    /**
     * Create the grid background used in multiple scenes
     */
    createGrid(lineColor = 0xff006e, alpha = 0.05, spacing = 40) {
        const graphics = this.scene.add.graphics();
        graphics.lineStyle(1, lineColor, alpha);

        for (let x = 0; x < GAME_WIDTH; x += spacing) {
            graphics.moveTo(x, 0);
            graphics.lineTo(x, GAME_HEIGHT);
        }
        for (let y = 0; y < GAME_HEIGHT; y += spacing) {
            graphics.moveTo(0, y);
            graphics.lineTo(GAME_WIDTH, y);
        }
        graphics.strokePath();

        return graphics;
    }

    /**
     * Create a modal overlay (darkened background)
     */
    createModalOverlay() {
        const overlay = this.scene.add.graphics();
        overlay.fillStyle(0x000000, 0.8);
        overlay.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
        overlay.setInteractive(
            new Phaser.Geom.Rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT),
            Phaser.Geom.Rectangle.Contains
        );
        return overlay;
    }

    /**
     * Create a modal panel
     */
    createModalPanel(x, y, width, height, borderColor) {
        const panel = this.scene.add.graphics();
        panel.fillStyle(0x0a0a1a);
        panel.fillRoundedRect(x, y, width, height, 15);
        panel.lineStyle(3, borderColor);
        panel.strokeRoundedRect(x, y, width, height, 15);
        return panel;
    }
}
