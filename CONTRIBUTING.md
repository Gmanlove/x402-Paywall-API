# Contributing to x402 Paywall API

Thank you for your interest in contributing! This project is part of the x402-stacks hackathon.

## Development Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev  # Uses nodemon for auto-reload
```

## Code Style

- Use semicolons
- 2 spaces for indentation
- Descriptive variable names
- Comment complex logic

## Adding New Features

### Adding a New Protected Endpoint

1. Create route file in `src/routes/`
2. Import payment verification
3. Return 402 if unpaid, data if paid

Example:

```javascript
const express = require('express');
const verifyPayment = require('../services/paymentVerifier');
const generatePaymentRequest = require('../utils/generatePaymentRequest');

const router = express.Router();

router.get('/', async (req, res) => {
  const paymentResult = await verifyPayment(req);
  
  if (!paymentResult.paid) {
    return res.status(402).json(generatePaymentRequest());
  }
  
  res.json({ 
    success: true, 
    data: 'Your protected data here' 
  });
});

module.exports = router;
```

### Enhancing Payment Verification

The current implementation is MVP-level for demo purposes. To add real verification:

1. Edit `src/services/paymentVerifier.js`
2. Uncomment the production code section
3. Add Stacks API integration
4. Verify transaction amount and recipient

## Testing

Before submitting:

```bash
# Start server
npm start

# Test all endpoints
curl http://localhost:4000/health
curl http://localhost:4000/api/data
curl -H "X-Payment-Tx: test" http://localhost:4000/api/data
```

## Project Structure

```
src/
├── server.js              # Main app
├── routes/                # Endpoint handlers
├── services/              # Business logic
└── utils/                 # Helper functions
```

## Future Enhancements

Ideas for post-hackathon:

- [ ] Full on-chain verification
- [ ] Rate limiting
- [ ] Payment expiration
- [ ] Dashboard UI
- [ ] Multiple pricing tiers
- [ ] Analytics

## Questions?

Open an issue on GitHub!

## License

MIT
