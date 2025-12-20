// Location definitions with price modifiers
export const LOCATIONS = {
    downtown: {
        name: 'Downtown',
        description: 'Business district - High prices, low heat',
        priceModifier: 1.3,
        heatModifier: 0.7,
        color: '#ff006e',
        x: 500, y: 150
    },
    docks: {
        name: 'The Docks',
        description: 'Import central - Cheap bulk prices',
        priceModifier: 0.7,
        heatModifier: 1.2,
        color: '#00f5d4',
        x: 850, y: 350
    },
    suburbs: {
        name: 'Suburbs',
        description: 'Quiet streets - Average prices',
        priceModifier: 1.0,
        heatModifier: 0.5,
        color: '#9b5de5',
        x: 200, y: 200
    },
    industrial: {
        name: 'Industrial',
        description: 'Abandoned warehouses - Meth cheap here',
        priceModifier: 0.85,
        heatModifier: 0.9,
        color: '#f15bb5',
        x: 750, y: 550
    },
    university: {
        name: 'University',
        description: 'Party central - Psychedelics premium',
        priceModifier: 1.2,
        heatModifier: 0.6,
        color: '#fee440',
        x: 350, y: 400
    },
    projects: {
        name: 'The Projects',
        description: 'Street level - Rock bottom prices',
        priceModifier: 0.6,
        heatModifier: 1.5,
        color: '#00bbf9',
        x: 150, y: 550
    },
    uptown: {
        name: 'Uptown',
        description: 'Rich clientele - Premium prices',
        priceModifier: 1.5,
        heatModifier: 0.4,
        color: '#f72585',
        x: 600, y: 300
    },
    beach: {
        name: 'Beach',
        description: 'Tourist trap - Variable market',
        priceModifier: 1.1,
        heatModifier: 0.8,
        color: '#4cc9f0',
        x: 900, y: 150
    }
};
