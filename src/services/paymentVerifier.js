const axios = require('axios');

/**
 * Payment Verification Service
 * Verifies payment on Stacks blockchain
 * 
 * MVP Implementation: Simpler verification for hackathon demo
 * Production: Full on-chain verification with Stacks API
 */

/**
 * Verify payment from request headers
 * @param {Object} req - Express request object
 * @returns {Promise<Object>} - { paid: boolean, txid: string|null }
 */
async function verifyPayment(req) {
    // Check for payment transaction ID in headers
    const txid = req.headers['x-payment-tx'] || req.headers['x-payment-txid'];

    if (!txid) {
        console.log('No transaction ID provided');
        return { paid: false, txid: null };
    }

    console.log(`Verifying transaction: ${txid}`);

    // MVP IMPLEMENTATION
    // For hackathon demo purposes, we accept the transaction ID as proof
    // In production, you would verify the transaction on-chain

    try {
        // Optional: Add basic validation
        if (txid.length < 10) {
            console.log('Invalid transaction ID format');
            return { paid: false, txid: null };
        }

        // For demo: treat any valid-looking txid as paid
        console.log('✅ Payment accepted (MVP mode)');
        return { paid: true, txid };

        // PRODUCTION IMPLEMENTATION (commented out for MVP)
        // Uncomment and modify for production use:
        /*
        const stacksApiUrl = process.env.STACKS_API_URL || 'https://api.testnet.hiro.so';
        const response = await axios.get(`${stacksApiUrl}/extended/v1/tx/${txid}`);
        
        if (response.data.tx_status === 'success') {
          // Verify the transaction sent correct amount to correct address
          const expectedAmount = parseInt(process.env.PRICE_MICROSTX);
          const expectedAddress = process.env.STACKS_ADDRESS;
          
          // Check transaction details match payment requirements
          // This is simplified - add your specific validation logic
          
          return { paid: true, txid };
        }
        
        return { paid: false, txid: null };
        */

    } catch (error) {
        console.error('Error verifying payment:', error.message);
        return { paid: false, txid: null };
    }
}

/**
 * Advanced verification (for future enhancement)
 * Verifies transaction on Stacks blockchain
 */
async function verifyOnChain(txid) {
    const stacksApiUrl = process.env.STACKS_API_URL || 'https://api.testnet.hiro.so';

    try {
        const response = await axios.get(`${stacksApiUrl}/extended/v1/tx/${txid}`);

        return {
            valid: response.data.tx_status === 'success',
            data: response.data
        };
    } catch (error) {
        console.error('On-chain verification failed:', error.message);
        return {
            valid: false,
            error: error.message
        };
    }
}

module.exports = verifyPayment;
module.exports.verifyOnChain = verifyOnChain;
