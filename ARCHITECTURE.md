# x402 Paywall API - Architecture

## System Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT                                   │
│                    (API Consumer)                                │
└────────────┬────────────────────────────────────────────────────┘
             │
             │ (1) GET /api/data
             │     (no payment header)
             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    EXPRESS SERVER                                │
│                   (Node.js + Express)                            │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Routes Layer                                             │  │
│  │  - /health         → Health Check                         │  │
│  │  - /              → API Info                              │  │
│  │  - /api/data      → Protected Endpoint                    │  │
│  └───────────────┬───────────────────────────────────────────┘  │
│                  │                                               │
│                  │ (2) Check payment                             │
│                  ▼                                               │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Payment Verification Service                             │  │
│  │  - Check X-Payment-Tx header                              │  │
│  │  - Validate transaction ID                                │  │
│  │  - (Optional) Verify on-chain                             │  │
│  └───────────────┬───────────────────────────────────────────┘  │
│                  │                                               │
│                  │ (3a) No payment found                         │
│                  ▼                                               │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Payment Request Generator                                │  │
│  │  - Generate x402-stacks metadata                          │  │
│  │  - Include payment instructions                           │  │
│  │  - Return HTTP 402                                        │  │
│  └───────────────────────────────────────────────────────────┘  │
└────────────┬────────────────────────────────────────────────────┘
             │
             │ (4) HTTP 402 Payment Required
             │     {
             │       "error": "Payment Required",
             │       "payment": { amount, address, ... }
             │     }
             ▼
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT                                   │
│                  (Receives 402 Response)                         │
└────────────┬────────────────────────────────────────────────────┘
             │
             │ (5) Make payment on Stacks blockchain
             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    STACKS BLOCKCHAIN                             │
│                       (Testnet)                                  │
│                                                                   │
│  - Client sends STX to recipient address                         │
│  - Transaction is recorded on-chain                              │
│  - Transaction ID generated: 0xabc123...                         │
└────────────┬────────────────────────────────────────────────────┘
             │
             │ (6) Transaction confirmed
             │     txid: 0xabc123...
             ▼
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT                                   │
│                (Retry with payment proof)                        │
└────────────┬────────────────────────────────────────────────────┘
             │
             │ (7) GET /api/data
             │     Header: X-Payment-Tx: 0xabc123...
             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    EXPRESS SERVER                                │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Payment Verification Service                             │  │
│  │  - Extract transaction ID from header                     │  │
│  │  - Validate format                                        │  │
│  │  - (MVP: Accept if valid format)                          │  │
│  │  - (Production: Verify on Stacks blockchain)              │  │
│  └───────────────┬───────────────────────────────────────────┘  │
│                  │                                               │
│                  │ (8) Payment verified ✓                        │
│                  ▼                                               │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Protected Route Handler                                  │  │
│  │  - Generate protected content                             │  │
│  │  - Return HTTP 200                                        │  │
│  └───────────────────────────────────────────────────────────┘  │
└────────────┬────────────────────────────────────────────────────┘
             │
             │ (9) HTTP 200 OK
             │     {
             │       "success": true,
             │       "data": { ... }
             │     }
             ▼
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT                                   │
│                  (Receives protected data) ✅                    │
└─────────────────────────────────────────────────────────────────┘
```

## Component Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Application                              │
│                                                                   │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐    │
│  │  Routes        │  │  Services      │  │  Utils         │    │
│  │                │  │                │  │                │    │
│  │  • healthRoute │  │  • payment     │  │  • generate    │    │
│  │  • paidRoute   │─▶│    Verifier    │─▶│    Payment     │    │
│  │                │  │                │  │    Request     │    │
│  └────────────────┘  └────────────────┘  └────────────────┘    │
│          │                    │                   │              │
│          └────────────────────┴───────────────────┘              │
│                             │                                    │
│                             ▼                                    │
│                    ┌────────────────┐                            │
│                    │  Express Core  │                            │
│                    │  • CORS        │                            │
│                    │  • JSON parser │                            │
│                    │  • Logger      │                            │
│                    └────────────────┘                            │
└─────────────────────────────────────────────────────────────────┘
                             │
                             ▼
                    ┌────────────────┐
                    │  Stacks API    │
                    │  (Optional)    │
                    └────────────────┘
```

## Data Flow

### Request WITHOUT Payment

```
Client Request
    ↓
Route Handler (paidRoute.js)
    ↓
Payment Verifier (paymentVerifier.js)
    ↓
Check Headers → No X-Payment-Tx found
    ↓
Generate Payment Request (generatePaymentRequest.js)
    ↓
Return HTTP 402 with payment metadata
    ↓
Client receives payment instructions
```

### Request WITH Payment

```
Client Request + X-Payment-Tx header
    ↓
Route Handler (paidRoute.js)
    ↓
Payment Verifier (paymentVerifier.js)
    ↓
Extract & Validate Transaction ID
    ↓
[MVP] Check format validity
[Production] Verify on Stacks blockchain
    ↓
Payment Valid ✓
    ↓
Return HTTP 200 with protected data
    ↓
Client receives content
```

## Technology Stack

```
┌─────────────────────────────────────┐
│         Frontend (Client)           │
│                                     │
│  • curl / fetch / axios             │
│  • Any HTTP client                  │
└──────────────┬──────────────────────┘
               │
               │ HTTP/HTTPS
               │
┌──────────────▼──────────────────────┐
│         Backend (Server)            │
│                                     │
│  • Node.js 16+                      │
│  • Express.js                       │
│  • dotenv (config)                  │
│  • cors (middleware)                │
│  • axios (HTTP client)              │
└──────────────┬──────────────────────┘
               │
               │ REST API / JSON-RPC
               │
┌──────────────▼──────────────────────┐
│      Blockchain (Stacks)            │
│                                     │
│  • Stacks Testnet                   │
│  • Hiro API                         │
│  • STX Transactions                 │
└─────────────────────────────────────┘
```

## Security Considerations

### Current Implementation (MVP)
- ✅ Transaction ID format validation
- ✅ CORS enabled for development
- ✅ Error handling middleware
- ⚠️ Accepts any valid-looking transaction ID

### Production Recommendations
- 🔒 Full on-chain verification
- 🔒 Amount validation
- 🔒 Recipient address validation
- 🔒 Payment expiration/timestamps
- 🔒 Rate limiting
- 🔒 API key authentication for providers

## Scalability

### Current Setup
- Single server instance
- In-memory state
- Suitable for: Demos, MVPs, small-scale testing

### Production Scaling
```
Load Balancer
    ↓
┌─────┴─────┐
Server 1  Server 2  ... Server N
    ↓         ↓          ↓
┌───────────────────────────┐
│    Shared Redis Cache     │
│   (Payment verification)  │
└───────────────────────────┘
    ↓
Stacks Blockchain
```

## Extension Points

1. **New Paid Endpoints**
   - Copy `paidRoute.js`
   - Customize response data
   - Register in `server.js`

2. **Different Payment Amounts**
   - Per-endpoint pricing
   - Dynamic pricing
   - Tiered pricing

3. **Additional Verification**
   - On-chain verification
   - Payment webhooks
   - Confirmation requirements

4. **Monitoring & Analytics**
   - Payment tracking
   - Revenue analytics
   - Usage metrics

## Comparison: Before vs After x402

### Traditional API (Before)

```
Request → [ Check Auth ] → Return Data
           ↓
    Subscription required
    Monthly billing
    All-or-nothing access
```

### x402 API (After)

```
Request → [ Check Payment ] → HTTP 402 / 200
           ↓
    Pay per use
    Instant settlement
    Granular access
```

## HTTP Status Codes Used

| Code | Meaning | When |
|------|---------|------|
| 200 | OK | Payment verified, data returned |
| 402 | Payment Required | No payment or invalid payment |
| 404 | Not Found | Invalid endpoint |
| 500 | Internal Server Error | Server error |

## Headers

### Request Headers
- `X-Payment-Tx` - Transaction ID (primary)
- `X-Payment-TxId` - Transaction ID (alternative)

### Response Headers
- `Content-Type: application/json`
- `Access-Control-Allow-Origin: *` (CORS)

---

**This architecture enables true HTTP 402 Payment Required functionality using the x402-stacks protocol on Stacks blockchain.**
