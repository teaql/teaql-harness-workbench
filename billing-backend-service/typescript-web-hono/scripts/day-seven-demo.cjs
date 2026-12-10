// Explicit local fixture demo; production main never imports this launcher.
process.env.DEMO_CANCELLATION='1';
process.env.DEMO_PORT??='3170';
process.env.BILLING_DEMO_PORT??='3171';
require('./day-three-demo.cjs');
