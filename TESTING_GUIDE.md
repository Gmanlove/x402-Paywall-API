# 🧪 Testing Guide

Complete guide to test your x402 Paywall API before the demo.

---

## Quick Test Checklist

- [ ] Server starts without errors
- [ ] Health endpoint works
- [ ] 402 response is correct
- [ ] Payment header works
- [ ] All fields in JSON are present
- [ ] Logs are clean and helpful

---

## 1. Installation Test

```bash
# In project root
npm install
```

**Expected:** No errors, all dependencies installed

---

## 2. Environment Setup Test

```bash
# Copy example env
cp .env.example .env

# Verify it exists
cat .env
```

**Expected:** See all environment variables with defaults

---

## 3. Server Start Test

```bash
npm start
```

**Expected output:**

```
╔════════════════════════════════════════════════════════╗
║                                                        ║
║        x402 Paywall API - Payment Required 💰          ║
║                                                        ║
╚════════════════════════════════════════════════════════╝

🚀 Server running on port 4000
🌐 Network: testnet
💵 Price: 100000 microSTX
📡 API URL: http://localhost:4000
```

---

## 4. Health Check Test

**Terminal 1 (server running):**
```bash
npm start
```

**Terminal 2 (testing):**
```bash
curl http://localhost:4000/health
```

**Expected response:**
```json
{
  "status": "healthy",
  "timestamp": "2026-02-14T15:00:00.000Z",
  "uptime": 5.123,
  "protocol": "x402-stacks",
  "network": "testnet"
}
```

✅ **Pass if:** Status 200, no errors

---

## 5. Root Endpoint Test

```bash
curl http://localhost:4000/
```

**Expected response:**
```json
{
  "name": "x402 Paywall API",
  "version": "1.0.0",
  "description": "Pay-Per-Use API Gateway using HTTP 402 and x402-stacks",
  "protocol": "x402-stacks",
  "network": "testnet",
  "endpoints": {
    "health": "/health",
    "paidData": "/api/data"
  }
}
```

✅ **Pass if:** All fields present, correct values

---

## 6. HTTP 402 Response Test (THE BIG ONE 🎯)

```bash
curl -i http://localhost:4000/api/data
```

**Expected response:**

```
HTTP/1.1 402 Payment Required
Content-Type: application/json

{
  "error": "Payment Required",
  "statusCode": 402,
  "protocol": "x402-stacks",
  "version": "1.0",
  "payment": {
    "amount": 100000,
    "currency": "STX",
    "displayAmount": "0.1 STX",
    "network": "testnet",
    "recipientAddress": "ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM"
  },
  "instructions": {
    "step1": "Send the specified amount of STX to the recipient address",
    "step2": "Include the transaction ID in the X-Payment-Tx header",
    "step3": "Retry your request with the payment proof"
  }
}
```

**Critical checks:**
- [ ] HTTP status code is **402** (not 200, not 400)
- [ ] `error` says "Payment Required"
- [ ] `protocol` says "x402-stacks"
- [ ] Payment amount is present
- [ ] Recipient address is present
- [ ] Instructions are clear

---

## 7. Payment Success Test

```bash
curl -i http://localhost:4000/api/data \
  -H "X-Payment-Tx: test_transaction_123456789"
```

**Expected response:**

```
HTTP/1.1 200 OK
Content-Type: application/json

{
  "success": true,
  "message": "🎉 Payment verified! You have unlocked the protected API.",
  "data": {
    "content": "This is the protected content that requires payment to access.",
    "timestamp": "2026-02-14T15:00:00.000Z",
    "transactionId": "test_transaction_123456789",
    "examples": [
      "Weather data",
      "AI-generated content",
      "Premium analytics",
      "Market insights"
    ]
  },
  "metadata": {
    "protocol": "x402-stacks",
    "network": "testnet",
    "priceInMicroSTX": "100000"
  }
}
```

**Critical checks:**
- [ ] HTTP status code is **200** (not 402)
- [ ] `success` is `true`
- [ ] Data is returned
- [ ] Transaction ID matches what was sent

---

## 8. Server Logs Test

When running tests, your server logs should show:

```
[2026-02-14T15:00:00.000Z] GET /api/data
🔍 Checking payment status...
No transaction ID provided
❌ Payment not found - returning 402
```

Then when you send with payment:

```
[2026-02-14T15:00:10.000Z] GET /api/data
🔍 Checking payment status...
Verifying transaction: test_transaction_123456789
✅ Payment accepted (MVP mode)
✅ Payment verified - returning protected data
```

---

## 9. Error Cases Test

### Test 404
```bash
curl http://localhost:4000/nonexistent
```

**Expected:** 404 with helpful message

### Test Invalid Transaction ID
```bash
curl http://localhost:4000/api/data \
  -H "X-Payment-Tx: bad"
```

**Expected:** 402 (because transaction ID too short)

---

## 10. Load Test (Optional)

```bash
# Install Apache Bench if needed
sudo apt-get install apache2-utils

# Test 100 requests
ab -n 100 -c 10 http://localhost:4000/health
```

**Expected:** No crashes, consistent response times

---

## 11. Full Flow Test (Demo Rehearsal)

Run this exact sequence before recording your demo:

```bash
# 1. Check health
curl http://localhost:4000/health

# 2. Request without payment
curl -i http://localhost:4000/api/data

# 3. Request with payment
curl -i http://localhost:4000/api/data \
  -H "X-Payment-Tx: demo_tx_abc123def456"

# 4. Verify all responses are correct
```

---

## 12. JSON Formatting Test

For pretty output during demo:

```bash
# Install jq if needed
sudo apt-get install jq

# Pretty print responses
curl http://localhost:4000/api/data | jq
```

---

## 🎯 Pre-Demo Checklist

Before recording your demo video:

- [ ] All tests pass
- [ ] Server starts cleanly
- [ ] No error messages in console
- [ ] HTTP 402 response is perfect
- [ ] Payment flow works smoothly
- [ ] Logs are helpful and clean
- [ ] .env file is configured
- [ ] README is complete
- [ ] Git repo is clean

---

## 🐛 Common Issues & Fixes

### Issue: Port 4000 already in use

**Fix:**
```bash
# Find process using port 4000
lsof -i :4000

# Kill it
kill -9 <PID>

# Or use different port in .env
PORT=4001
```

### Issue: Module not found

**Fix:**
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### Issue: CORS errors

**Fix:** Already handled! CORS is enabled in server.js

### Issue: Environment variables not loading

**Fix:**
```bash
# Make sure .env exists
ls -la .env

# Make sure it's loaded
cat .env
```

---

## 📊 Success Criteria

Your API is ready for demo when:

✅ HTTP 402 is returned correctly  
✅ Payment flow works end-to-end  
✅ All JSON fields are present  
✅ Logs are clean and informative  
✅ No errors in console  
✅ Response times < 100ms  
✅ README is complete  

---

## 🎬 Final Test Before Recording

Run this complete sequence:

```bash
# Start server
npm start

# In another terminal:
# Test 1: Health
curl http://localhost:4000/health && echo "\n✅ Health check passed"

# Test 2: 402
STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:4000/api/data)
[ "$STATUS" = "402" ] && echo "✅ HTTP 402 working" || echo "❌ HTTP 402 FAILED"

# Test 3: Payment
STATUS=$(curl -s -o /dev/null -w "%{http_code}" -H "X-Payment-Tx: test" http://localhost:4000/api/data)
[ "$STATUS" = "200" ] && echo "✅ Payment flow working" || echo "❌ Payment flow FAILED"

echo "\n🎬 Ready for demo!"
```

---

**You're ready to win! 🏆**
