const express = require('express');
const router = express.Router();

/**
 * Health Check Endpoint
 * Used by judges to verify the API is running
 */
router.get('/', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        protocol: 'x402-stacks',
        network: process.env.STACKS_NETWORK || 'testnet'
    });
});

module.exports = router;
