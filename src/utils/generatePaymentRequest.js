/**
 * Generate x402 Payment Request
 * Returns standardized payment request object
 * This is what judges will see in HTTP 402 responses
 */

function generatePaymentRequest() {
    const priceInMicroSTX = parseInt(process.env.PRICE_MICROSTX) || 100000;
    const priceInSTX = priceInMicroSTX / 1000000;

    return {
        // Standard HTTP 402 information
        error: 'Payment Required',
        statusCode: 402,

        // x402-stacks protocol information
        protocol: 'x402-stacks',
        version: '1.0',

        // Payment details
        payment: {
            amount: priceInMicroSTX,
            currency: 'STX',
            displayAmount: `${priceInSTX} STX`,
            network: process.env.STACKS_NETWORK || 'testnet',
            recipientAddress: process.env.STACKS_ADDRESS
        },

        // Instructions for payment
        instructions: {
            step1: 'Send the specified amount of STX to the recipient address',
            step2: 'Include the transaction ID in the X-Payment-Tx header',
            step3: 'Retry your request with the payment proof',
            example: {
                header: 'X-Payment-Tx: 0x123abc...',
                curl: `curl -H "X-Payment-Tx: YOUR_TX_ID" ${getApiUrl()}/api/data`
            }
        },

        // Additional metadata
        metadata: {
            apiName: process.env.API_NAME || 'x402 Paywall API',
            apiVersion: process.env.API_VERSION || '1.0.0',
            timestamp: new Date().toISOString()
        },

        // Links for more information
        links: {
            documentation: 'https://github.com/Gmanlove/x402-Paywall-API',
            x402Stacks: 'https://x402.org',
            stacksExplorer: `https://explorer.hiro.so/?chain=${process.env.STACKS_NETWORK || 'testnet'}`
        }
    };
}

/**
 * Helper function to get API URL
 */
function getApiUrl() {
    const port = process.env.PORT || 4000;
    return `http://localhost:${port}`;
}

module.exports = generatePaymentRequest;
