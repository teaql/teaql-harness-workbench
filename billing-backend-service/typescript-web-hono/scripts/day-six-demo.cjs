// Explicit local fixture launcher; never imported by production main.
process.env.DEMO_CANCELLATION='1';
process.env.DEMO_PORT??='3160';
process.env.BILLING_DEMO_PORT??='3161';
require('./day-three-demo.cjs');
