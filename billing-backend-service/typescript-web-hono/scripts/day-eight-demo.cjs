// Explicit loopback fixture demo; production startup never imports this file.
process.env.DEMO_CANCELLATION='1';
process.env.DEMO_PORT??='3180';
process.env.BILLING_DEMO_PORT??='3181';
process.env.DEMO_LOSE_CANCEL_RESPONSE??='1';
process.env.DEMO_CANCEL_READBACK_DELAY_MS??='1500';
require('./day-three-demo.cjs');
