import { GAME_WIDTH, GAME_HEIGHT, MAX_INVENTORY, DEBT_INTEREST, TOTAL_DAYS } from '../constants/index.js';
import { DRUGS } from '../constants/drugs.js';
import { LOCATIONS } from '../constants/locations.js';
import { gameState } from '../state/gameState.js';
import { generatePrices, formatCash } from '../utils/helpers.js';
import { UIComponents } from '../ui/UIComponents.js';

export class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    create() {
        this.ui = new UIComponents(this);
        this.cameras.main.fadeIn(500);

        // Generate initial prices if needed
        if (Object.keys(gameState.prices).length === 0) {
            gameState.prices = generatePrices(gameState.location);
        }

        // Background
        this.add.image(GAME_WIDTH / 2, GAME_HEIGHT / 2, 'background');
        this.ui.createGrid();

        // Create UI sections
        this.createHeader();
        this.createMarketPanel();
        this.createInventoryPanel();
        this.createActionPanel();
        this.createEventDisplay();

        // Check for random event
        if (gameState.eventMessage) {
            this.showEvent(gameState.eventMessage);
            gameState.eventMessage = null;
        }
    }

    createHeader() {
        // Header background
        const headerBg = this.add.graphics();
        headerBg.fillStyle(0x0a0a1a, 0.9);
        headerBg.fillRect(0, 0, GAME_WIDTH, 70);
        headerBg.lineStyle(2, 0xff006e);
        headerBg.lineBetween(0, 70, GAME_WIDTH, 70);

        // Day counter
        this.add.text(20, 20, `DAY ${gameState.day}/${TOTAL_DAYS}`, {
            fontFamily: 'Orbitron',
            fontSize: '24px',
            fontWeight: '700',
            color: '#ff006e'
        });

        // Location
        const loc = LOCATIONS[gameState.location];
        this.add.text(20, 48, loc.name.toUpperCase(), {
            fontFamily: 'Share Tech Mono',
            fontSize: '14px',
            color: loc.color
        });

        // Cash
        this.add.text(250, 20, 'CASH', {
            fontFamily: 'Share Tech Mono',
            fontSize: '12px',
            color: '#888'
        });
        this.add.text(250, 36, formatCash(gameState.cash), {
            fontFamily: 'Orbitron',
            fontSize: '22px',
            fontWeight: '700',
            color: '#00f5d4'
        });

        // Debt
        this.add.text(420, 20, 'DEBT', {
            fontFamily: 'Share Tech Mono',
            fontSize: '12px',
            color: '#888'
        });
        this.add.text(420, 36, formatCash(gameState.debt), {
            fontFamily: 'Orbitron',
            fontSize: '22px',
            fontWeight: '700',
            color: gameState.debt > 0 ? '#ff4444' : '#00f5d4'
        });

        // Net Worth
        const netWorth = gameState.getNetWorth();
        this.add.text(590, 20, 'NET WORTH', {
            fontFamily: 'Share Tech Mono',
            fontSize: '12px',
            color: '#888'
        });
        this.add.text(590, 36, formatCash(netWorth), {
            fontFamily: 'Orbitron',
            fontSize: '22px',
            fontWeight: '700',
            color: netWorth >= 0 ? '#9b5de5' : '#ff4444'
        });

        // Inventory space
        const invCount = gameState.getTotalInventory();
        this.add.text(780, 20, 'INVENTORY', {
            fontFamily: 'Share Tech Mono',
            fontSize: '12px',
            color: '#888'
        });
        this.add.text(780, 36, `${invCount}/${MAX_INVENTORY}`, {
            fontFamily: 'Orbitron',
            fontSize: '22px',
            fontWeight: '700',
            color: invCount >= MAX_INVENTORY ? '#ff4444' : '#fee440'
        });

        // Heat meter
        this.add.text(920, 20, 'HEAT', {
            fontFamily: 'Share Tech Mono',
            fontSize: '12px',
            color: '#888'
        });

        const heatBg = this.add.graphics();
        heatBg.fillStyle(0x333333);
        heatBg.fillRoundedRect(920, 40, 60, 10, 5);

        const heatFill = this.add.graphics();
        const heatWidth = Math.min(60, (gameState.heat / 100) * 60);
        heatFill.fillStyle(gameState.heat > 70 ? 0xff4444 : gameState.heat > 40 ? 0xffa500 : 0x00ff00);
        heatFill.fillRoundedRect(920, 40, heatWidth, 10, 5);
    }

    createMarketPanel() {
        const panelX = 20;
        const panelY = 90;
        const panelW = 480;
        const panelH = 360;

        const panel = this.add.graphics();
        panel.fillStyle(0x0a0a1a, 0.9);
        panel.fillRoundedRect(panelX, panelY, panelW, panelH, 10);
        panel.lineStyle(2, 0xff006e);
        panel.strokeRoundedRect(panelX, panelY, panelW, panelH, 10);

        // Title
        this.add.text(panelX + 20, panelY + 15, 'MARKET PRICES', {
            fontFamily: 'Orbitron',
            fontSize: '18px',
            fontWeight: '700',
            color: '#ff006e'
        });

        // Column headers
        this.add.text(panelX + 20, panelY + 50, 'PRODUCT', {
            fontFamily: 'Share Tech Mono',
            fontSize: '12px',
            color: '#666'
        });
        this.add.text(panelX + 180, panelY + 50, 'PRICE', {
            fontFamily: 'Share Tech Mono',
            fontSize: '12px',
            color: '#666'
        });
        this.add.text(panelX + 280, panelY + 50, 'BUY', {
            fontFamily: 'Share Tech Mono',
            fontSize: '12px',
            color: '#666'
        });
        this.add.text(panelX + 380, panelY + 50, 'SELL', {
            fontFamily: 'Share Tech Mono',
            fontSize: '12px',
            color: '#666'
        });

        // Drug rows
        let yOffset = panelY + 75;
        Object.keys(DRUGS).forEach(drugKey => {
            const drug = DRUGS[drugKey];
            const price = gameState.prices[drugKey];
            const owned = gameState.inventory[drugKey];

            // Drug name with icon
            this.add.text(panelX + 20, yOffset, `${drug.icon} ${drug.name}`, {
                fontFamily: 'Share Tech Mono',
                fontSize: '16px',
                color: drug.color
            });

            // Price
            this.add.text(panelX + 180, yOffset, formatCash(price), {
                fontFamily: 'Orbitron',
                fontSize: '14px',
                color: '#fff'
            });

            // Buy button - FIXED: centered position
            this.ui.createSmallButton(panelX + 300, yOffset + 8, 'BUY', 0x00f5d4, () => {
                this.showTradeModal(drugKey, 'buy');
            });

            // Sell button - FIXED: centered position
            const sellBtn = this.ui.createSmallButton(panelX + 400, yOffset + 8, 'SELL', 0xff006e, () => {
                this.showTradeModal(drugKey, 'sell');
            });

            // Dim sell button if no inventory
            if (owned === 0) {
                sellBtn.setAlpha(0.3);
            }

            yOffset += 35;
        });
    }

    createInventoryPanel() {
        const panelX = 520;
        const panelY = 90;
        const panelW = 460;
        const panelH = 180;

        const panel = this.add.graphics();
        panel.fillStyle(0x0a0a1a, 0.9);
        panel.fillRoundedRect(panelX, panelY, panelW, panelH, 10);
        panel.lineStyle(2, 0x00f5d4);
        panel.strokeRoundedRect(panelX, panelY, panelW, panelH, 10);

        this.add.text(panelX + 20, panelY + 15, 'YOUR STASH', {
            fontFamily: 'Orbitron',
            fontSize: '18px',
            fontWeight: '700',
            color: '#00f5d4'
        });

        // Inventory grid
        let col = 0;
        let row = 0;
        Object.keys(DRUGS).forEach(drugKey => {
            const drug = DRUGS[drugKey];
            const owned = gameState.inventory[drugKey];

            const x = panelX + 25 + col * 110;
            const y = panelY + 55 + row * 55;

            // Background for each item
            const itemBg = this.add.graphics();
            itemBg.fillStyle(owned > 0 ? 0x1a1a2e : 0x0f0f1a, 0.8);
            itemBg.fillRoundedRect(x, y, 100, 45, 5);

            this.add.text(x + 10, y + 5, drug.icon, {
                fontSize: '16px'
            });

            this.add.text(x + 35, y + 5, drug.name.substring(0, 6), {
                fontFamily: 'Share Tech Mono',
                fontSize: '12px',
                color: owned > 0 ? drug.color : '#444'
            });

            this.add.text(x + 35, y + 22, `x${owned}`, {
                fontFamily: 'Orbitron',
                fontSize: '14px',
                color: owned > 0 ? '#fff' : '#333'
            });

            col++;
            if (col >= 4) {
                col = 0;
                row++;
            }
        });
    }

    createActionPanel() {
        const panelX = 520;
        const panelY = 290;
        const panelW = 460;
        const panelH = 160;

        const panel = this.add.graphics();
        panel.fillStyle(0x0a0a1a, 0.9);
        panel.fillRoundedRect(panelX, panelY, panelW, panelH, 10);
        panel.lineStyle(2, 0x9b5de5);
        panel.strokeRoundedRect(panelX, panelY, panelW, panelH, 10);

        this.add.text(panelX + 20, panelY + 15, 'ACTIONS', {
            fontFamily: 'Orbitron',
            fontSize: '18px',
            fontWeight: '700',
            color: '#9b5de5'
        });

        // FIXED: Action buttons now use centered positioning
        // Travel button
        this.ui.createActionButton(panelX + 90, panelY + 80, 'TRAVEL', '✈️', 0xff006e, () => {
            this.scene.start('MapScene');
        });

        // Pay debt button
        this.ui.createActionButton(panelX + 230, panelY + 80, 'PAY DEBT', '💰', 0x00f5d4, () => {
            this.showDebtModal();
        });

        // Loan shark button
        this.ui.createActionButton(panelX + 370, panelY + 80, 'BORROW', '🦈', 0xff4444, () => {
            this.showBorrowModal();
        });

        // End day info
        this.add.text(panelX + 20, panelY + 130, 'Travel to a new location to advance the day', {
            fontFamily: 'Share Tech Mono',
            fontSize: '12px',
            color: '#666'
        });
    }

    createEventDisplay() {
        const panelX = 20;
        const panelY = 470;
        const panelW = 960;
        const panelH = 210;

        const panel = this.add.graphics();
        panel.fillStyle(0x0a0a1a, 0.9);
        panel.fillRoundedRect(panelX, panelY, panelW, panelH, 10);
        panel.lineStyle(2, 0xfee440);
        panel.strokeRoundedRect(panelX, panelY, panelW, panelH, 10);

        this.add.text(panelX + 20, panelY + 15, 'MARKET INTEL', {
            fontFamily: 'Orbitron',
            fontSize: '18px',
            fontWeight: '700',
            color: '#fee440'
        });

        // Location description
        const loc = LOCATIONS[gameState.location];
        this.add.text(panelX + 20, panelY + 50, `📍 ${loc.description}`, {
            fontFamily: 'Share Tech Mono',
            fontSize: '14px',
            color: '#aaa'
        });

        // Tips and info
        const tips = [
            '💡 Prices vary by location - scout the market!',
            '⚠️ High heat attracts police attention',
            '📈 Watch for price spikes and crashes',
            `🏦 Debt accrues ${(DEBT_INTEREST * 100).toFixed(0)}% interest daily`,
            '🎯 Pay off your debt before day 30 to win!'
        ];

        tips.forEach((tip, i) => {
            this.add.text(panelX + 20 + (i < 3 ? 0 : 480), panelY + 80 + (i % 3) * 25, tip, {
                fontFamily: 'Share Tech Mono',
                fontSize: '13px',
                color: '#888'
            });
        });

        // Price analysis
        const cheapest = Object.keys(gameState.prices).reduce((a, b) =>
            (gameState.prices[a] / DRUGS[a].basePrice) < (gameState.prices[b] / DRUGS[b].basePrice) ? a : b
        );
        const expensive = Object.keys(gameState.prices).reduce((a, b) =>
            (gameState.prices[a] / DRUGS[a].basePrice) > (gameState.prices[b] / DRUGS[b].basePrice) ? a : b
        );

        this.add.text(panelX + 20, panelY + 165, `🔥 Hot Deal: ${DRUGS[cheapest].name} is cheap here!`, {
            fontFamily: 'Share Tech Mono',
            fontSize: '14px',
            color: '#00ff00'
        });

        this.add.text(panelX + 350, panelY + 165, `💎 Premium: ${DRUGS[expensive].name} sells high!`, {
            fontFamily: 'Share Tech Mono',
            fontSize: '14px',
            color: '#ff006e'
        });
    }

    showTradeModal(drugKey, action) {
        const drug = DRUGS[drugKey];
        const price = gameState.prices[drugKey];
        const owned = gameState.inventory[drugKey];
        const currentInv = gameState.getTotalInventory();

        // Calculate max amounts
        let maxAmount;
        if (action === 'buy') {
            const maxBySpace = MAX_INVENTORY - currentInv;
            const maxByCash = Math.floor(gameState.cash / price);
            maxAmount = Math.min(maxBySpace, maxByCash);
        } else {
            maxAmount = owned;
        }

        if (maxAmount <= 0) {
            this.ui.showNotification(action === 'buy' ?
                (currentInv >= MAX_INVENTORY ? 'Inventory full!' : 'Not enough cash!') :
                'Nothing to sell!', '#ff4444');
            return;
        }

        // Create modal overlay
        this.ui.createModalOverlay();

        // Modal panel
        const modalX = GAME_WIDTH / 2 - 200;
        const modalY = GAME_HEIGHT / 2 - 150;
        this.ui.createModalPanel(modalX, modalY, 400, 300, action === 'buy' ? 0x00f5d4 : 0xff006e);

        // Title
        this.add.text(GAME_WIDTH / 2, modalY + 30, `${action.toUpperCase()} ${drug.name.toUpperCase()}`, {
            fontFamily: 'Orbitron',
            fontSize: '24px',
            fontWeight: '700',
            color: action === 'buy' ? '#00f5d4' : '#ff006e'
        }).setOrigin(0.5);

        // Price info
        this.add.text(GAME_WIDTH / 2, modalY + 70, `Price: ${formatCash(price)} each`, {
            fontFamily: 'Share Tech Mono',
            fontSize: '16px',
            color: '#fff'
        }).setOrigin(0.5);

        // Current amount
        let amount = 1;
        const amountText = this.add.text(GAME_WIDTH / 2, modalY + 130, `Amount: ${amount}`, {
            fontFamily: 'Orbitron',
            fontSize: '32px',
            fontWeight: '700',
            color: '#fff'
        }).setOrigin(0.5);

        // Total cost
        const totalText = this.add.text(GAME_WIDTH / 2, modalY + 170, `Total: ${formatCash(price * amount)}`, {
            fontFamily: 'Share Tech Mono',
            fontSize: '18px',
            color: '#fee440'
        }).setOrigin(0.5);

        // Amount controls - FIXED positions
        const updateAmount = (delta) => {
            amount = Math.max(1, Math.min(maxAmount, amount + delta));
            amountText.setText(`Amount: ${amount}`);
            totalText.setText(`Total: ${formatCash(price * amount)}`);
        };

        this.ui.createAmountButton(GAME_WIDTH / 2 - 150, modalY + 130, '-10', () => updateAmount(-10));
        this.ui.createAmountButton(GAME_WIDTH / 2 - 90, modalY + 130, '-1', () => updateAmount(-1));
        this.ui.createAmountButton(GAME_WIDTH / 2 + 90, modalY + 130, '+1', () => updateAmount(1));
        this.ui.createAmountButton(GAME_WIDTH / 2 + 150, modalY + 130, '+10', () => updateAmount(10));

        // Max button
        this.ui.createPresetButton(GAME_WIDTH / 2, modalY + 200, `MAX (${maxAmount})`, 0xfee440, () => {
            amount = maxAmount;
            amountText.setText(`Amount: ${amount}`);
            totalText.setText(`Total: ${formatCash(price * amount)}`);
        });

        // Confirm button
        this.ui.createModalButton(GAME_WIDTH / 2 - 70, modalY + 250, 'CONFIRM',
            action === 'buy' ? 0x00f5d4 : 0xff006e, () => {
                if (action === 'buy') {
                    gameState.buy(drugKey, amount);
                    this.ui.showNotification(`Bought ${amount} ${drug.name}!`, '#00f5d4');
                } else {
                    gameState.sell(drugKey, amount);
                    this.ui.showNotification(`Sold ${amount} ${drug.name} for ${formatCash(price * amount)}!`, '#ff006e');
                }
                this.scene.restart();
            });

        // Cancel button
        this.ui.createModalButton(GAME_WIDTH / 2 + 70, modalY + 250, 'CANCEL', 0x666666, () => {
            this.scene.restart();
        });
    }

    showDebtModal() {
        if (gameState.debt <= 0) {
            this.ui.showNotification('No debt to pay!', '#00f5d4');
            return;
        }

        this.ui.createModalOverlay();

        const modalX = GAME_WIDTH / 2 - 200;
        const modalY = GAME_HEIGHT / 2 - 120;
        this.ui.createModalPanel(modalX, modalY, 400, 240, 0x00f5d4);

        this.add.text(GAME_WIDTH / 2, modalY + 30, 'PAY DEBT', {
            fontFamily: 'Orbitron',
            fontSize: '24px',
            fontWeight: '700',
            color: '#00f5d4'
        }).setOrigin(0.5);

        this.add.text(GAME_WIDTH / 2, modalY + 70, `Current Debt: ${formatCash(gameState.debt)}`, {
            fontFamily: 'Share Tech Mono',
            fontSize: '18px',
            color: '#ff4444'
        }).setOrigin(0.5);

        this.add.text(GAME_WIDTH / 2, modalY + 100, `Your Cash: ${formatCash(gameState.cash)}`, {
            fontFamily: 'Share Tech Mono',
            fontSize: '16px',
            color: '#00f5d4'
        }).setOrigin(0.5);

        const maxPayment = Math.min(gameState.cash, gameState.debt);
        let amount = maxPayment;

        const amountText = this.add.text(GAME_WIDTH / 2, modalY + 140, `Pay: ${formatCash(amount)}`, {
            fontFamily: 'Orbitron',
            fontSize: '24px',
            fontWeight: '700',
            color: '#fff'
        }).setOrigin(0.5);

        // Amount buttons
        const amounts = [100, 500, 1000, maxPayment];
        amounts.forEach((amt, i) => {
            this.ui.createPresetButton(modalX + 60 + i * 80, modalY + 180,
                amt === maxPayment ? 'MAX' : formatCash(amt), 0x00f5d4, () => {
                    amount = Math.min(amt, maxPayment);
                    amountText.setText(`Pay: ${formatCash(amount)}`);
                });
        });

        this.ui.createModalButton(GAME_WIDTH / 2 - 70, modalY + 210, 'PAY', 0x00f5d4, () => {
            gameState.payDebt(amount);
            this.ui.showNotification(`Paid ${formatCash(amount)} towards debt!`, '#00f5d4');
            this.scene.restart();
        });

        this.ui.createModalButton(GAME_WIDTH / 2 + 70, modalY + 210, 'CANCEL', 0x666666, () => {
            this.scene.restart();
        });
    }

    showBorrowModal() {
        this.ui.createModalOverlay();

        const modalX = GAME_WIDTH / 2 - 200;
        const modalY = GAME_HEIGHT / 2 - 120;
        this.ui.createModalPanel(modalX, modalY, 400, 240, 0xff4444);

        this.add.text(GAME_WIDTH / 2, modalY + 30, '🦈 LOAN SHARK', {
            fontFamily: 'Orbitron',
            fontSize: '24px',
            fontWeight: '700',
            color: '#ff4444'
        }).setOrigin(0.5);

        this.add.text(GAME_WIDTH / 2, modalY + 65, `"Need some cash? ${(DEBT_INTEREST * 100).toFixed(0)}% daily interest."`, {
            fontFamily: 'Share Tech Mono',
            fontSize: '14px',
            color: '#ff8888',
            fontStyle: 'italic'
        }).setOrigin(0.5);

        this.add.text(GAME_WIDTH / 2, modalY + 95, `Current Debt: ${formatCash(gameState.debt)}`, {
            fontFamily: 'Share Tech Mono',
            fontSize: '16px',
            color: '#ff4444'
        }).setOrigin(0.5);

        let amount = 1000;
        const amountText = this.add.text(GAME_WIDTH / 2, modalY + 135, `Borrow: ${formatCash(amount)}`, {
            fontFamily: 'Orbitron',
            fontSize: '24px',
            fontWeight: '700',
            color: '#fff'
        }).setOrigin(0.5);

        const amounts = [500, 1000, 2000, 5000];
        amounts.forEach((amt, i) => {
            this.ui.createPresetButton(modalX + 60 + i * 80, modalY + 175, formatCash(amt), 0xff4444, () => {
                amount = amt;
                amountText.setText(`Borrow: ${formatCash(amount)}`);
            });
        });

        this.ui.createModalButton(GAME_WIDTH / 2 - 70, modalY + 210, 'BORROW', 0xff4444, () => {
            gameState.borrow(amount);
            this.ui.showNotification(`Borrowed ${formatCash(amount)}. Don't forget to pay up!`, '#ff4444');
            this.scene.restart();
        });

        this.ui.createModalButton(GAME_WIDTH / 2 + 70, modalY + 210, 'CANCEL', 0x666666, () => {
            this.scene.restart();
        });
    }

    showEvent(message) {
        const overlay = this.add.graphics();
        overlay.fillStyle(0x000000, 0.7);
        overlay.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

        const eventBox = this.add.graphics();
        eventBox.fillStyle(0x1a1a2e);
        eventBox.fillRoundedRect(GAME_WIDTH / 2 - 250, GAME_HEIGHT / 2 - 80, 500, 160, 15);
        eventBox.lineStyle(3, 0xfee440);
        eventBox.strokeRoundedRect(GAME_WIDTH / 2 - 250, GAME_HEIGHT / 2 - 80, 500, 160, 15);

        this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 50, '⚡ EVENT ⚡', {
            fontFamily: 'Orbitron',
            fontSize: '24px',
            fontWeight: '700',
            color: '#fee440'
        }).setOrigin(0.5);

        this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2, message, {
            fontFamily: 'Share Tech Mono',
            fontSize: '16px',
            color: '#fff',
            wordWrap: { width: 450 },
            align: 'center'
        }).setOrigin(0.5);

        this.ui.createModalButton(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 55, 'OK', 0xfee440, () => {
            this.scene.restart();
        });
    }
}
