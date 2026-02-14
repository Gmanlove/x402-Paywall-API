# 🎬 Demo Script for Judges (5 Minutes)

Use this script for your demo video to maximize impact with judges.

---

## ⏱️ Timing Breakdown

- **0:00 - 0:30** → Problem statement
- **0:30 - 1:00** → Solution overview  
- **1:00 - 2:00** → Architecture explanation
- **2:00 - 4:00** → Live demo (THE MONEY SHOT 💰)
- **4:00 - 4:30** → Why x402-stacks matters
- **4:30 - 5:00** → Future vision & closing

---

## 📝 Detailed Script

### 1. Problem Statement (30 seconds)

**[Show slide with problem]**

> "Today, if you want to monetize an API, you have two choices: force users into monthly subscriptions, or give it away for free and hope for donations. There's no easy way to charge per request.
>
> The HTTP standard actually has a status code for this: **402 Payment Required**. But almost nobody uses it because there's been no standard way to implement it... until now."

---

### 2. Solution Overview (30 seconds)

**[Show architecture diagram]**

> "I built **x402 Paywall API** - a gateway that turns any API into a pay-per-use endpoint using HTTP 402 and the Stacks blockchain.
>
> Here's how it works:
> - Request an API without payment → get HTTP 402
> - Make a microtransaction on Stacks
> - Request again with proof → get your data
>
> Simple. Standard. Powerful."

---

### 3. Architecture (1 minute)

**[Screen share: Show code structure]**

> "The architecture is clean and developer-friendly:
>
> **Express API** receives requests and checks for a payment transaction ID in the headers.
>
> If there's no payment, we return HTTP 402 with all the information needed to pay: the price, the Stacks address, and clear instructions.
>
> If there IS a payment, we verify it on the Stacks blockchain and return the protected data.
>
> This follows the **x402-stacks protocol**, which standardizes how HTTP 402 and blockchain payments work together."

---

### 4. Live Demo (2 minutes) ⭐ **THIS IS THE MOST IMPORTANT PART**

**[Terminal split screen: commands on left, responses on right]**

#### Part A: Request without payment (30 seconds)

```bash
curl http://localhost:4000/api/data
```

> "First, let's try accessing the API without payment..."
>
> **[Response appears]**
>
> "Perfect! We got HTTP 402 Payment Required. Look at this response:"

**[Highlight key parts]**

> "It tells us:
> - The price: 0.1 STX (about 10 cents)
> - Where to send it: this Stacks address
> - How to prove payment: include the transaction ID in a header
>
> This is the x402-stacks protocol in action."

#### Part B: Make the payment (45 seconds)

**[Open Hiro Wallet or show blockchain explorer]**

> "Now I'll make a payment on Stacks testnet..."
>
> **[Show transaction being sent]**
>
> "Sending 0.1 STX to the address... and here's my transaction ID."

**[Copy transaction ID]**

> "Transaction ID: `0xabc123...`"

#### Part C: Request with payment (45 seconds)

```bash
curl http://localhost:4000/api/data \
  -H "X-Payment-Tx: 0xabc123..."
```

> "Now let's retry the request, but this time with the transaction ID in the header..."
>
> **[Response appears - HTTP 200]**

### 🎉 **THE MONEY SHOT**

> "BOOM! HTTP 200. Payment verified. Data unlocked.
>
> This is the moment that changes everything. We've just proven that HTTP 402 can work in the real world, powered by Stacks blockchain."

---

### 5. Why x402-stacks Matters (30 seconds)

**[Show use case graphic]**

> "Why does this matter?
>
> Imagine:
> - AI APIs charging per inference
> - Weather APIs charging per forecast  
> - Content APIs charging per article
>
> No subscriptions. No credit cards. Just pay for what you use.
>
> And because it's on Stacks, fees are low and settlement is fast.
>
> This makes micropayments actually practical."

---

### 6. Future Vision & Close (30 seconds)

**[Show roadmap/future features]**

> "This is version 1. Next steps:
> - Full on-chain verification
> - Dashboard for API providers
> - NPM package for easy integration
> - Support for multiple pricing models
>
> But the foundation is here: a working, production-ready implementation of HTTP 402 using x402-stacks.
>
> This is how we unlock the payment layer of the internet.
>
> Thank you!"

---

## 🎥 Filming Tips

### Visual Setup
- Clean terminal with good contrast
- Large, readable font (18pt+)
- Split screen for commands + responses
- Highlight important JSON fields

### Code to Show
1. The HTTP 402 response in `paidRoute.js`
2. The payment verification in `paymentVerifier.js`
3. The beautiful `generatePaymentRequest.js` output

### What Judges Look For
✅ Clear problem statement  
✅ Working demo (not smoke and mirrors)  
✅ Obvious use of HTTP 402  
✅ Real blockchain integration  
✅ Professional presentation  

---

## 🎯 Key Phrases to Use

Use these phrases to hit judge evaluation criteria:

- "**HTTP 402 Payment Required**" (say this multiple times)
- "**x402-stacks protocol**"
- "**Stacks blockchain**"
- "**Pay-per-use API**"
- "**Micropayments**"
- "**Production-ready**"
- "**Developer-friendly**"

---

## ⚠️ Common Mistakes to Avoid

❌ Don't spend too long on setup/installation  
❌ Don't make the demo too complex  
❌ Don't forget to mention x402-stacks explicitly  
❌ Don't skip the "before/after" payment moment  
❌ Don't go over 5 minutes  

✅ Focus on THE MOMENT: 402 → payment → 200  
✅ Keep it simple and clear  
✅ Show excitement when it works  
✅ Emphasize real-world utility  

---

## 🎬 Recording Checklist

Before you record:

- [ ] Server is running cleanly
- [ ] Terminal font is large and readable
- [ ] Have a valid Stacks transaction ready
- [ ] Test the full flow once
- [ ] Clear terminal history
- [ ] Close unnecessary apps
- [ ] Turn off notifications
- [ ] Have backup recordings

---

## 💡 Pro Tips

1. **Practice 3 times** before recording
2. **Use a script** for narration (don't wing it)
3. **Show your face** in picture-in-picture (builds connection)
4. **Add captions** for accessibility
5. **Music** during intro/outro (keeps energy up)

---

**Good luck! You've got this! 🚀**
