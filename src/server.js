require('dotenv').config();
const express = require('express');
const cors = require('cors');

const paidRoute = require('./routes/paidRoute');
const healthRoute = require('./routes/healthRoute');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.path}`);
    next();
});

// Routes
app.use('/health', healthRoute);
app.use('/api/data', paidRoute);

// Welcome route
app.get('/', (req, res) => {
    res.json({
        name: process.env.API_NAME || 'x402 Paywall API',
        version: process.env.API_VERSION || '1.0.0',
        description: 'Pay-Per-Use API Gateway using HTTP 402 and x402-stacks',
        protocol: 'x402-stacks',
        network: process.env.STACKS_NETWORK || 'testnet',
        endpoints: {
            health: '/health',
            paidData: '/api/data'
        },
        documentation: 'https://github.com/Gmanlove/x402-Paywall-API'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Endpoint not found',
        availableEndpoints: {
            health: '/health',
            paidData: '/api/data'
        }
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({
        error: 'Internal server error',
        message: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log('╔════════════════════════════════════════════════════════╗');
    console.log('║                                                        ║');
    console.log('║        x402 Paywall API - Payment Required 💰          ║');
    console.log('║                                                        ║');
    console.log('╚════════════════════════════════════════════════════════╝');
    console.log('');
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`🌐 Network: ${process.env.STACKS_NETWORK || 'testnet'}`);
    console.log(`💵 Price: ${process.env.PRICE_MICROSTX || 100000} microSTX`);
    console.log(`📡 API URL: http://localhost:${PORT}`);
    console.log('');
    console.log('Available endpoints:');
    console.log(`  GET  /              - API information`);
    console.log(`  GET  /health        - Health check`);
    console.log(`  GET  /api/data      - Protected endpoint (402 Payment Required)`);
    console.log('');
});
