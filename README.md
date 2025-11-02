# 🛡️ DeFiGuard — Decentralized Insurance for DeFi Pools
### Built with: **Stellar + Soroban (Rust Smart Contracts)**  
### Niche: **DeFi Insurance / Risk Protection**

---

## 🧩 Problem Statement

In decentralized finance (DeFi), users deposit money into **pools** (like liquidity pools or lending pools) to earn rewards.  
But if the smart contract of a pool has a **bug** or gets **hacked**, the funds can vanish instantly.  

When this happens, users **lose everything**, and there is **no safety net** to protect them.  

💸 Billions of dollars have already been lost due to pool failures and exploits.

**Example:**  
A pool holding $10M is hacked → the contract drains → all users lose funds.  
There’s currently no decentralized system that automatically reimburses them.

---

## 💡 Our Solution — DeFiGuard

**DeFiGuard** is a decentralized insurance protocol that protects DeFi users from smart contract or pool failures.

### 🧠 How It Works
1. Users **buy insurance** by paying a small premium.  
2. Liquidity Providers (LPs) **add funds** to the insurance pool to earn yield.  
3. If a pool **fails or drains**, the insured users **automatically receive payouts** from the pool.  

Everything is handled **on-chain** via **Soroban smart contracts** written in **Rust**.

---

## ⚙️ Technical Overview

### 🔧 Smart Contract Modules
| Function | Purpose |
|-----------|----------|
| `add_liquidity()` | Add liquidity to the insurance pool |
| `buy_insurance()` | User buys insurance for a specific pool |
| `verify_pool_drain()` | Check if the insured pool is drained |
| `trigger_claim()` | Automatically pay users if a drain is verified |

Our smart contract runs on **Stellar Testnet**, compiled using **Rust → WebAssembly (WASM)**, and deployed via the **Stellar CLI**.

---

## 🧩 The Verification Problem

The hardest part of DeFi insurance is **detecting if a pool was truly drained**.

Example:  
If a pool’s balance drops from 100,000 → 500 tokens, is it a hack or normal withdrawal?  

We need a fair and reliable way to **verify** this before triggering payouts.

---

## 🔍 Our Verification Strategy

We plan to solve this step-by-step, improving as we go.

### 🥇 Stage 1: **Simulated Verification (MVP Stage)**
For our MVP, we **simulate pool drains** using mock data:
- Store each pool’s “expected balance.”
- Pass in a “current balance.”
- If the balance drops below 10% of expected, mark as “drained.”

✅ Fully on-chain  
✅ Simple & demo-ready  
❌ Not real-world accurate yet  

---

### 🥈 Stage 2: **Oracle Integration (Next Phase)**
We’ll use an **off-chain monitoring oracle** that:
- Periodically checks real pool balances through APIs.  
- Reports large, sudden drops (e.g., >90%) back to our Soroban contract.  

✅ Works with live data  
❌ Relies on off-chain service  

---

### 🥉 Stage 3: **Community Verification (Future Upgrade)**
Add a **DAO-based claim validation system**:
- Users submit a claim with proof.  
- Validators vote to confirm or reject.  
- Approved claims get paid automatically.

✅ Decentralized & fair  
❌ Slower process  

---

## 🧠 Architecture Overview


1. **Users** pay premiums or provide liquidity.  
2. **Smart Contract** stores funds & logic.  
3. **Oracle / DAO** confirms when a drain occurs.  

---

## 🧪 MVP Example Flow

1. Alice buys insurance for Pool #1 (pays 10 XLM).  
2. Bob adds liquidity (deposits 1000 XLM).  
3. Pool balance “drops” from 1000 → 50 XLM (simulated).  
4. `verify_pool_drain()` detects a drain.  
5. `trigger_claim()` pays Alice automatically.

✅ Fully working simulation on testnet.  
✅ Demonstrates the entire insurance logic flow.

---

## 🗓️ 25-Day MVP Roadmap

| Phase | Days | Goals | Deliverables |
|-------|------|--------|---------------|
| **Week 1** | 1–7 | Learn Soroban + Rust, setup environment, test CLI | Basic hello-world contract on testnet |
| **Week 2** | 8–14 | Write contract functions (`buy_insurance`, `add_liquidity`, `verify_pool_drain`, `trigger_claim`) | Core Soroban smart contract ready |
| **Week 3** | 15–20 | Test contract with mock data, simulate pool drains | Working on-chain tests and logs |
| **Week 4** | 21–25 | Build simple front-end + presentation | Web UI, demo video, GitHub docs |

---

## 🚀 Future Enhancements

- 🔗 Real oracle integration (monitoring real pool balances)  
- 🧮 Dynamic premium pricing based on risk level  
- 🏛️ DAO-based claim validation governance  
- 🌐 Multi-chain deployment  
- 📊 Real-time user & LP dashboard  

---

## 🏆 Impact

By providing on-chain insurance on **Stellar**, DeFiGuard will:

- Build **trust and safety** in DeFi  
- Encourage **more participation** from users  
- Create **real-world utility** for Soroban smart contracts  

> 🧭 In one line: **DeFiGuard is the safety net DeFi has been missing.**

---

## 👩‍💻 Team

**Team Name:** 404 Not Found 
**Tech Stack:** Rust · Soroban · Stellar CLI · JavaScript (Frontend)  



## 🧠 Architecture Overview

