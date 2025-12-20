import { GAME_WIDTH, GAME_HEIGHT, MAX_INVENTORY, TOTAL_DAYS } from '../constants/index.js';
import { DRUGS } from '../constants/drugs.js';
import { LOCATIONS } from '../constants/locations.js';
import { EVENTS } from '../constants/events.js';
import { gameState } from '../state/gameState.js';
import { generatePrices } from '../utils/helpers.js';
import { UIComponents } from '../ui/UIComponents.js';

export class MapScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MapScene' });
    }

    create() {
        this.ui = new UIComponents(this);

        // Background
        this.add.image(GAME_WIDTH / 2, GAME_HEIGHT / 2, 'background');
        this.ui.createGrid();

        // Title
        this.add.text(GAME_WIDTH / 2, 40, 'SELECT DESTINATION', {
            fontFamily: 'Orbitron',
            fontSize: '28px',
            fontWeight: '700',
            color: '#ff006e'
        }).setOrigin(0.5);

        this.add.text(GAME_WIDTH / 2, 75, `Current Location: ${LOCATIONS[gameState.location].name}`, {
            fontFamily: 'Share Tech Mono',
            fontSize: '16px',
            color: '#00f5d4'
        }).setOrigin(0.5);

        // Draw connections between locations
        this.drawConnections();

        // Create location nodes
        Object.keys(LOCATIONS).forEach(locKey => {
            this.createLocationNode(locKey);
        });

        // Back button - FIXED: centered position
        this.ui.createBackButton(80, GAME_HEIGHT - 40, () => {
            this.scene.start('GameScene');
        });
    }

    drawConnections() {
        const graphics = this.add.graphics();
        graphics.lineStyle(2, 0x333333, 0.5);

        const connections = [
            ['downtown', 'suburbs'],
            ['downtown', 'uptown'],
            ['downtown', 'beach'],
            ['suburbs', 'university'],
            ['university', 'projects'],
            ['projects', 'industrial'],
            ['industrial', 'docks'],
            ['docks', 'beach'],
            ['uptown', 'beach'],
            ['uptown', 'industrial']
        ];

        connections.forEach(([from, to]) => {
            const loc1 = LOCATIONS[from];
            const loc2 = LOCATIONS[to];
            graphics.moveTo(loc1.x, loc1.y);
            graphics.lineTo(loc2.x, loc2.y);
        });

        graphics.strokePath();
    }

    /**
     * Create a location node on the map
     * FIXED: Hitbox now properly centered and sized to match visual circle
     */
    createLocationNode(locKey) {
        const loc = LOCATIONS[locKey];
        const isCurrent = gameState.location === locKey;
        const nodeRadius = 35;

        const container = this.add.container(loc.x, loc.y);

        // Parse the location color
        const colorValue = Phaser.Display.Color.HexStringToColor(loc.color).color;

        // Glow effect for current location
        if (isCurrent) {
            const glow = this.add.graphics();
            glow.fillStyle(colorValue, 0.3);
            glow.fillCircle(0, 0, 45);
            container.add(glow);

            this.tweens.add({
                targets: glow,
                alpha: 0.1,
                duration: 1000,
                yoyo: true,
                repeat: -1
            });
        }

        // Node background - centered at (0, 0)
        const nodeBg = this.add.graphics();
        nodeBg.fillStyle(0x0a0a1a);
        nodeBg.fillCircle(0, 0, nodeRadius);
        nodeBg.lineStyle(3, colorValue);
        nodeBg.strokeCircle(0, 0, nodeRadius);
        container.add(nodeBg);

        // Location initial
        const initial = this.add.text(0, 0, loc.name.charAt(0), {
            fontFamily: 'Orbitron',
            fontSize: '24px',
            fontWeight: '700',
            color: loc.color
        }).setOrigin(0.5);
        container.add(initial);

        // Location name
        const nameText = this.add.text(0, 50, loc.name, {
            fontFamily: 'Share Tech Mono',
            fontSize: '14px',
            color: isCurrent ? loc.color : '#888'
        }).setOrigin(0.5);
        container.add(nameText);

        // Description (shown on hover)
        const descText = this.add.text(0, 70, loc.description, {
            fontFamily: 'Share Tech Mono',
            fontSize: '11px',
            color: '#666'
        }).setOrigin(0.5).setAlpha(0);
        container.add(descText);

        if (!isCurrent) {
            // Create an invisible zone for the hit area instead of using container
            const hitZone = this.add.zone(0, 0, nodeRadius * 2, nodeRadius * 2);
            hitZone.setInteractive({ useHandCursor: true });
            container.add(hitZone);

            hitZone.on('pointerover', () => {
                nodeBg.clear();
                nodeBg.fillStyle(colorValue, 0.2);
                nodeBg.fillCircle(0, 0, nodeRadius + 3);
                nodeBg.lineStyle(3, colorValue);
                nodeBg.strokeCircle(0, 0, nodeRadius + 3);
                descText.setAlpha(1);
            });

            hitZone.on('pointerout', () => {
                nodeBg.clear();
                nodeBg.fillStyle(0x0a0a1a);
                nodeBg.fillCircle(0, 0, nodeRadius);
                nodeBg.lineStyle(3, colorValue);
                nodeBg.strokeCircle(0, 0, nodeRadius);
                descText.setAlpha(0);
            });

            hitZone.on('pointerdown', () => {
                this.travelTo(locKey);
            });
        }
    }

    travelTo(locKey) {
        // Use gameState travel method
        gameState.travel(locKey);

        // Generate new prices
        gameState.prices = generatePrices(locKey);

        // Random event chance (20%)
        if (Math.random() < 0.2) {
            this.triggerRandomEvent();
        }

        // Check win/lose conditions
        if (gameState.day > TOTAL_DAYS) {
            this.checkGameEnd();
        } else {
            this.cameras.main.fade(500, 0, 0, 0);
            this.time.delayedCall(500, () => {
                this.scene.start('GameScene');
            });
        }
    }

    triggerRandomEvent() {
        const event = EVENTS[Math.floor(Math.random() * EVENTS.length)];

        switch (event.type) {
            case 'price_spike':
                gameState.prices[event.drug] = Math.round(gameState.prices[event.drug] * event.multiplier);
                break;
            case 'price_crash':
                gameState.prices[event.drug] = Math.round(gameState.prices[event.drug] * event.multiplier);
                break;
            case 'police':
                Object.keys(gameState.inventory).forEach(drug => {
                    const loss = Math.floor(gameState.inventory[drug] * event.loss);
                    gameState.inventory[drug] -= loss;
                });
                gameState.heat = Math.min(100, gameState.heat + 30);
                break;
            case 'mugging':
                gameState.cash = Math.round(gameState.cash * (1 - event.loss));
                break;
            case 'find_drugs':
                const space = MAX_INVENTORY - gameState.getTotalInventory();
                const gained = Math.min(event.amount, space);
                gameState.inventory[event.drug] += gained;
                break;
            case 'find_cash':
                gameState.cash += event.amount;
                break;
        }

        gameState.eventMessage = event.message;
    }

    checkGameEnd() {
        if (gameState.debt <= 0) {
            gameState.won = true;
        }
        gameState.gameOver = true;
        this.scene.start('GameOverScene');
    }
}
