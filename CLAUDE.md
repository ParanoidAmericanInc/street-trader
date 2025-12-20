# Street Trader

A Dope Wars-style trading game built with Phaser 3.

## Project Overview

This is a single-page browser game where players trade commodities across different city locations, manage debt with a loan shark, and try to maximize profits within 30 days.

## Tech Stack

- **Game Engine**: Phaser 3.60.0 (loaded via CDN)
- **Fonts**: Google Fonts (VT323, Orbitron, Share Tech Mono)
- **Module System**: ES Modules (native browser support)

## Game Mechanics

- **Starting conditions**: $2,000 cash, $5,500 debt, 100 inventory slots
- **Objective**: Pay off debt before day 30
- **Debt interest**: 10% daily (compounding)
- **Locations**: 8 areas with different price modifiers and heat levels
- **Random events**: Price spikes/crashes, police raids, muggings, found items

## Project Structure

```
street-trader/
├── index.html              # Main HTML shell (minimal)
├── CLAUDE.md               # This file
├── css/
│   └── styles.css          # All CSS styles
└── src/
    ├── main.js             # Game initialization & Phaser config
    ├── constants/
    │   ├── index.js        # Re-exports all constants
    │   ├── gameConfig.js   # Game dimensions, starting values
    │   ├── drugs.js        # Drug definitions (name, price, volatility)
    │   ├── locations.js    # Location data (modifiers, positions)
    │   └── events.js       # Random event definitions
    ├── state/
    │   └── gameState.js    # Centralized game state management
    ├── utils/
    │   └── helpers.js      # Utility functions (generatePrices, formatCash)
    ├── scenes/
    │   ├── index.js        # Re-exports all scenes
    │   ├── BootScene.js    # Texture generation, initial setup
    │   ├── TitleScene.js   # Title screen
    │   ├── GameScene.js    # Main gameplay (trading, UI)
    │   ├── MapScene.js     # Location selection map
    │   └── GameOverScene.js # End game screen
    └── ui/
        └── UIComponents.js # Reusable UI component factory
```

## Key Modules

### Constants (`src/constants/`)
- `gameConfig.js`: `GAME_WIDTH`, `GAME_HEIGHT`, `STARTING_CASH`, `STARTING_DEBT`, `MAX_INVENTORY`, `TOTAL_DAYS`, `DEBT_INTEREST`
- `drugs.js`: `DRUGS` object with name, basePrice, volatility, color, icon
- `locations.js`: `LOCATIONS` object with name, description, priceModifier, heatModifier, color, x, y
- `events.js`: `EVENTS` array with type, message, and effect data

### State (`src/state/`)
- `gameState.js`: Singleton class managing all game state with methods:
  - `reset()` - Initialize/reset game state
  - `getTotalInventory()` - Sum of all inventory
  - `getNetWorth()` - Cash + inventory value - debt
  - `buy(drugKey, amount)` - Purchase drugs
  - `sell(drugKey, amount)` - Sell drugs
  - `payDebt(amount)` - Pay off debt
  - `borrow(amount)` - Borrow from loan shark
  - `travel(locationKey)` - Move to new location, advance day

### UI Components (`src/ui/`)
- `UIComponents.js`: Factory class for creating consistent UI elements:
  - `createSmallButton()` - Small action buttons (BUY/SELL)
  - `createActionButton()` - Medium buttons with icons
  - `createModalButton()` - Modal dialog buttons
  - `createAmountButton()` - +/- amount controls
  - `createPresetButton()` - Preset amount buttons
  - `createBackButton()` - Navigation back button
  - `showNotification()` - Toast notifications
  - `createGrid()` - Background grid pattern
  - `createModalOverlay()` - Darkened modal background
  - `createModalPanel()` - Modal dialog container

## Development

### Requirements
- A local web server (ES modules require HTTP, not file://)

### Running Locally

```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve .

# VS Code
# Use the "Live Server" extension
```

Then open `http://localhost:8000` in your browser.

## Code Patterns

### Adding a New Drug
1. Add entry to `src/constants/drugs.js`
2. Prices are auto-generated based on location modifiers

### Adding a New Location
1. Add entry to `src/constants/locations.js`
2. Add connections in `MapScene.drawConnections()` if needed

### Adding a New Random Event
1. Add entry to `src/constants/events.js`
2. Handle new event type in `MapScene.triggerRandomEvent()` if needed

### Scene Transitions
```javascript
this.cameras.main.fade(500, 0, 0, 0);
this.time.delayedCall(500, () => {
    this.scene.start('NextScene');
});
```

## Hitbox Fix Notes

The original code had offset issues with interactive elements. Fixed by:
1. Centering all button graphics around (0, 0) instead of using offsets
2. Setting container sizes to match visual dimensions
3. Using properly centered hit areas for circles (location nodes)
4. All UI components now use consistent centered positioning

## Known Issues / TODOs

- [ ] Add save/load functionality (localStorage)
- [ ] Add sound effects and music
- [ ] Mobile touch controls optimization
- [ ] Add more random events
- [ ] Balance testing for difficulty curve
- [ ] Add high score leaderboard
