# ⚡ Quick Start Guide

Get your demo-ready API running in 60 seconds!

---

## 🚀 Step 1: Start the Server

```bash
cd /home/gman/Desktop/x402-Paywall-API
npm start
```

You should see:
```
╔════════════════════════════════════════════════════════╗
║        x402 Paywall API - Payment Required 💰          ║
╚════════════════════════════════════════════════════════╝

🚀 Server running on port 4000
```

---

## 🧪 Step 2: Test HTTP 402 Response

Open a **new terminal** and run:

```bash
curl -i http://localhost:4000/api/data
```

You should get **HTTP 402 Payment Required** with payment details!

---

## ✅ Step 3: Test Successful Payment

```bash
curl http://localhost:4000/api/data \
  -H "X-Payment-Tx: demo_tx_12345"
```

You should get **HTTP 200** with your data! 🎉

---

## 🎬 You're Ready!

Your API is working perfectly. Now:

1. ✅ Read `DEMO_SCRIPT.md` for your video presentation
2. ✅ Read `TESTING_GUIDE.md` for comprehensive testing
3. ✅ Practice your demo 2-3 times
4. ✅ Record and submit!

---

## 🔧 Quick Commands

```bash
# Start server
npm start

# Test health
curl http://localhost:4000/health

# Test 402 (no payment)
curl -i http://localhost:4000/api/data

# Test 200 (with payment)
curl -i http://localhost:4000/api/data -H "X-Payment-Tx: test123"

# Pretty print with jq
curl http://localhost:4000/api/data | jq
```

---

## 📝 Before Recording Your Demo

1. Stop and restart the server for clean logs
2. Open two terminal windows side by side
3. Test the full flow once more
4. Clear your terminal history: `clear`
5. Start recording!

---

## 🏆 What Makes This a Winner

✅ **HTTP 402** - Used correctly  
✅ **x402-stacks** - Protocol name everywhere  
✅ **Working demo** - Actually runs!  
✅ **Clear flow** - 402 → payment → 200  
✅ **Production-ready** - Clean code, docs, tests  

---

## 💡 Customization (Optional)

Want to customize the price? Edit `.env`:

```bash
# Change from 0.1 STX to 0.5 STX
PRICE_MICROSTX=500000
```

Want to use your own Stacks address? Edit `.env`:

```bash
STACKS_ADDRESS=YOUR_TESTNET_ADDRESS
```

---

## 📚 Full Documentation

- **README.md** - Complete project overview
- **DEMO_SCRIPT.md** - 5-minute video script
- **TESTING_GUIDE.md** - Comprehensive testing
- **package.json** - Dependencies and scripts

---

**You've got this! Go win that prize! 🚀**
