const express = require('express');
const verifyPayment = require('../services/paymentVerifier');
const generatePaymentRequest = require('../utils/generatePaymentRequest');

const router = express.Router();

/**
 * Protected API Endpoint
 * Returns HTTP 402 if payment not verified
 * Returns data if payment is verified
 */
router.get('/', async (req, res) => {
    try {
        console.log('🔍 Checking payment status...');

        const paymentResult = await verifyPayment(req);

        if (!paymentResult.paid) {
            console.log('❌ Payment not found - returning 402');

            // Return HTTP 402 Payment Required with x402 metadata
            return res.status(402).json(generatePaymentRequest());
        }

        console.log('✅ Payment verified - returning protected data');

        // Payment verified - return the protected data
        res.json({
            success: true,
            message: '🎉 Payment verified! You have unlocked the protected API.',
            data: {
                content: 'This is the protected content that requires payment to access.',
                timestamp: new Date().toISOString(),
                transactionId: paymentResult.txid,
                examples: [
                    'Weather data',
                    'AI-generated content',
                    'Premium analytics',
                    'Market insights'
                ]
            },
            metadata: {
                protocol: 'x402-stacks',
                network: process.env.STACKS_NETWORK,
                priceInMicroSTX: process.env.PRICE_MICROSTX
            }
        });

    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            error: 'Internal server error',
            message: 'Failed to process payment verification'
        });
    }
});

module.exports = router;
