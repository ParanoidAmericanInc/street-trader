import { STARTING_CASH, STARTING_DEBT, MAX_INVENTORY, DEBT_INTEREST } from '../constants/index.js';
import { DRUGS } from '../constants/drugs.js';
import { LOCATIONS } from '../constants/locations.js';

// Game state singleton
class GameState {
    constructor() {
        this.reset();
    }

    reset() {
        this.cash = STARTING_CASH;
        this.debt = STARTING_DEBT;
        this.day = 1;
        this.location = 'downtown';
        this.inventory = {};
        this.prices = {};
        this.heat = 0;
        this.health = 100;
        this.eventMessage = null;
        this.gameOver = false;
        this.won = false;

        // Initialize inventory for all drugs
        Object.keys(DRUGS).forEach(drug => {
            this.inventory[drug] = 0;
        });
    }

    getTotalInventory() {
        return Object.values(this.inventory).reduce((a, b) => a + b, 0);
    }

    getNetWorth() {
        let worth = this.cash - this.debt;
        Object.keys(this.inventory).forEach(drug => {
            worth += this.inventory[drug] * this.prices[drug];
        });
        return worth;
    }

    getRemainingSpace() {
        return MAX_INVENTORY - this.getTotalInventory();
    }

    canBuy(drugKey, amount) {
        const price = this.prices[drugKey];
        const totalCost = price * amount;
        const spaceNeeded = amount;

        return this.cash >= totalCost && this.getRemainingSpace() >= spaceNeeded;
    }

    canSell(drugKey, amount) {
        return this.inventory[drugKey] >= amount;
    }

    buy(drugKey, amount) {
        if (!this.canBuy(drugKey, amount)) return false;

        const price = this.prices[drugKey];
        this.cash -= price * amount;
        this.inventory[drugKey] += amount;
        return true;
    }

    sell(drugKey, amount) {
        if (!this.canSell(drugKey, amount)) return false;

        const price = this.prices[drugKey];
        this.cash += price * amount;
        this.inventory[drugKey] -= amount;
        return true;
    }

    payDebt(amount) {
        const payment = Math.min(amount, this.debt, this.cash);
        this.cash -= payment;
        this.debt -= payment;
        return payment;
    }

    borrow(amount) {
        this.cash += amount;
        this.debt += amount;
    }

    applyDailyInterest() {
        this.debt = Math.round(this.debt * (1 + DEBT_INTEREST));
    }

    travel(locationKey) {
        this.day++;
        this.location = locationKey;

        // Apply debt interest
        this.applyDailyInterest();

        // Adjust heat based on location
        const loc = LOCATIONS[locationKey];
        this.heat = Math.max(0, Math.min(100, this.heat + (loc.heatModifier - 1) * 20));
    }
}

// Export singleton instance
export const gameState = new GameState();
