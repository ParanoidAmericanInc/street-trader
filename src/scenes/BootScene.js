import { GAME_WIDTH, GAME_HEIGHT } from '../constants/index.js';

export class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    create() {
        this.createTextures();
        this.scene.start('TitleScene');
    }

    createTextures() {
        // Create gradient background texture
        const bgGraphics = this.add.graphics();
        bgGraphics.fillGradientStyle(0x0a0a1a, 0x0a0a1a, 0x1a1a3a, 0x1a1a3a, 1);
        bgGraphics.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
        bgGraphics.generateTexture('background', GAME_WIDTH, GAME_HEIGHT);
        bgGraphics.destroy();

        // Create button texture
        const btnGraphics = this.add.graphics();
        btnGraphics.fillStyle(0x1a1a2e);
        btnGraphics.fillRoundedRect(0, 0, 200, 50, 8);
        btnGraphics.lineStyle(2, 0xff006e);
        btnGraphics.strokeRoundedRect(0, 0, 200, 50, 8);
        btnGraphics.generateTexture('button', 200, 50);
        btnGraphics.destroy();

        // Create small button
        const smallBtnGraphics = this.add.graphics();
        smallBtnGraphics.fillStyle(0x1a1a2e);
        smallBtnGraphics.fillRoundedRect(0, 0, 100, 40, 6);
        smallBtnGraphics.lineStyle(2, 0x00f5d4);
        smallBtnGraphics.strokeRoundedRect(0, 0, 100, 40, 6);
        smallBtnGraphics.generateTexture('smallButton', 100, 40);
        smallBtnGraphics.destroy();

        // Create location node
        const nodeGraphics = this.add.graphics();
        nodeGraphics.fillStyle(0xff006e);
        nodeGraphics.fillCircle(25, 25, 25);
        nodeGraphics.fillStyle(0x1a1a2e);
        nodeGraphics.fillCircle(25, 25, 20);
        nodeGraphics.generateTexture('locationNode', 50, 50);
        nodeGraphics.destroy();

        // Create panel texture
        const panelGraphics = this.add.graphics();
        panelGraphics.fillStyle(0x0a0a1a, 0.95);
        panelGraphics.fillRoundedRect(0, 0, 300, 400, 10);
        panelGraphics.lineStyle(2, 0xff006e);
        panelGraphics.strokeRoundedRect(0, 0, 300, 400, 10);
        panelGraphics.generateTexture('panel', 300, 400);
        panelGraphics.destroy();
    }
}
