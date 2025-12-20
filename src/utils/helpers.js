import { DRUGS } from '../constants/drugs.js';
import { LOCATIONS } from '../constants/locations.js';

/**
 * Generate prices for all drugs at a specific location
 * @param {string} location - Location key
 * @returns {Object} Prices object with drug keys and prices
 */
export function generatePrices(location) {
    const loc = LOCATIONS[location];
    const prices = {};

    Object.keys(DRUGS).forEach(drug => {
        const d = DRUGS[drug];
        let basePrice = d.basePrice * loc.priceModifier;

        // Special location modifiers
        if (location === 'industrial' && drug === 'meth') basePrice *= 0.5;
        if (location === 'university' && (drug === 'lsd' || drug === 'mushrooms' || drug === 'molly')) basePrice *= 1.4;
        if (location === 'uptown' && drug === 'cocaine') basePrice *= 1.3;
        if (location === 'projects' && drug === 'heroin') basePrice *= 0.6;

        // Random volatility
        const volatilityRange = basePrice * d.volatility;
        const randomFactor = (Math.random() - 0.5) * 2 * volatilityRange;

        prices[drug] = Math.max(10, Math.round(basePrice + randomFactor));
    });

    return prices;
}

/**
 * Format a number as currency
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency string
 */
export function formatCash(amount) {
    return '$' + amount.toLocaleString();
}

/**
 * Convert a hex color number to a CSS hex string
 * @param {number} color - Color as number (e.g., 0xff006e)
 * @returns {string} CSS hex color string (e.g., '#ff006e')
 */
export function colorToHex(color) {
    return '#' + color.toString(16).padStart(6, '0');
}

/**
 * Parse a CSS hex color to a Phaser-compatible number
 * @param {string} hexString - CSS hex color (e.g., '#ff006e')
 * @returns {number} Color as number
 */
export function hexToColor(hexString) {
    return parseInt(hexString.replace('#', ''), 16);
}
