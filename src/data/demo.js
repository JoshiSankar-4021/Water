export const products = [
  { size: '250 mL', name: 'The Guest Bottle', use: 'Meetings, weddings and welcome tables', units: 48 },
  { size: '500 mL', name: 'The Everyday Bottle', use: 'Commutes, lunch breaks and days out', units: 24 },
  { size: '1 L', name: 'The Table Bottle', use: 'Shared meals, hotel rooms and longer trips', units: 12 },
  { size: '20 L', name: 'The Dispenser Jar', use: 'Offices, venues and shared spaces', units: 1 },
];

export const coverage = {
  '110001': { city: 'New Delhi', outlet: 'Central Delhi retail counter' },
  '400001': { city: 'Mumbai', outlet: 'Fort neighbourhood retail counter' },
  '560001': { city: 'Bengaluru', outlet: 'Central Bengaluru retail counter' },
};

export const formatNumber = new Intl.NumberFormat('en-IN');
