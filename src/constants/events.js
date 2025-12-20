// Random events that can occur during gameplay
export const EVENTS = [
    { type: 'price_spike', drug: 'cocaine', message: 'Cartel bust! Cocaine prices skyrocket!', multiplier: 4 },
    { type: 'price_spike', drug: 'weed', message: 'Dispensary raid! Weed prices double!', multiplier: 2 },
    { type: 'price_crash', drug: 'mushrooms', message: 'Good growing season! Mushroom prices crash!', multiplier: 0.25 },
    { type: 'price_spike', drug: 'meth', message: 'DEA busts major lab! Meth prices soar!', multiplier: 3 },
    { type: 'price_crash', drug: 'lsd', message: 'Grateful Dead reunion! LSD floods the market!', multiplier: 0.3 },
    { type: 'police', message: 'POLICE RAID! You lost some product!', loss: 0.3 },
    { type: 'mugging', message: 'You got jumped! Lost some cash!', loss: 0.2 },
    { type: 'find_drugs', drug: 'weed', message: 'Found a stash! Free weed!', amount: 5 },
    { type: 'find_cash', message: 'Found a wallet on the ground!', amount: 500 },
    { type: 'tip', message: 'Got a hot tip: prices changing tomorrow!' }
];
