# 📌 VoteChain – Decentralised Voting System
*A Blockchain-Based Secure & Transparent Voting Application*

---

## 🚀 Overview
**VoteChain** is a decentralized voting system built on the **Ethereum blockchain** using **Solidity, Truffle, Ganache, React, Web3.js, and MetaMask**.  
The system eliminates centralized servers by storing all election data directly on the blockchain, ensuring **security, transparency, and immutability**.

![Admin](client/public/1.png)

## 🛠️ Tech Stack

![Add Candidate](client/public/2.png)

### **Blockchain**
- Solidity  
- Ethereum / EVM  
- Truffle  
- Ganache  
- MetaMask  
- Web3.js  

![Add Voter](client/public/3.png)

### **Frontend**
- React.js  
- React Router  
- React Hook Form  
- CSS  

![Verify Voter](client/public/4.png)

### **Tools**
- Node.js  
- npm  
- VS Code  

![Voting](client/public/5.png)

## ⚙️ Features

### 🔹 Admin Panel
- Set election details  
- Add candidates  
- View & verify voters  
- Start & end election  

![Results](client/public/6.png)

### 🔹 Voter Functions
- Register using MetaMask  
- Get verified by admin  
- Cast one secure vote  
- View results after election ends  

### 🔹 Blockchain Guarantees
- Tamper-proof voting  
- No double voting  
- Fully transparent vote count  
- Immutable data stored on-chain  

---

## 🧩 Smart Contract Capabilities
- Candidate management  
- Voter registration & verification  
- Voting logic  
- Election start/end control  
- Result generation  

Smart contract stores:  
`candidateDetails`, `voterDetails`, `voters[]`, `voteCount`, `start/end flags`

---

## 📂 Project Structure

.
├── README.md
├── client
│   ├── package-lock.json
│   ├── package.json
│   ├── public
│   │   ├── 1.png
│   │   ├── 2.png
│   │   ├── 3.png
│   │   ├── 4.png
│   │   ├── 5.png
│   │   ├── 6.png
│   │   ├── favicon.png
│   │   └── index.html
│   └── src
│       ├── App.css
│       ├── App.js
│       ├── component
│       │   ├── Admin
│       │   │   ├── AddCandidate
│       │   │   │   ├── AddCandidate.css
│       │   │   │   └── AddCandidate.js
│       │   │   ├── AdminLogs
│       │   │   │   ├── AdminLogs.css
│       │   │   │   └── AdminLogs.js
│       │   │   ├── AdminManager
│       │   │   │   ├── AdminManager.css
│       │   │   │   └── AdminManager.js
│       │   │   ├── StartEnd
│       │   │   │   ├── StartEnd.css
│       │   │   │   └── StartEnd.js
│       │   │   └── Verification
│       │   │       ├── Verification.css
│       │   │       └── Verification.js
│       │   ├── AdminOnly.js
│       │   ├── Dashboard.css
│       │   ├── Dashboard.js
│       │   ├── ElectionStatus.js
│       │   ├── Footer
│       │   │   ├── Footer.css
│       │   │   └── Footer.js
│       │   ├── Home.css
│       │   ├── Home.js
│       │   ├── Navbar
│       │   │   ├── Navbar.css
│       │   │   ├── Navigation.js
│       │   │   └── NavigationAdmin.js
│       │   ├── NotInit.js
│       │   ├── Registration
│       │   │   ├── Registration.css
│       │   │   └── Registration.js
│       │   ├── Results
│       │   │   ├── Results.css
│       │   │   └── Results.js
│       │   ├── StartEnd.js
│       │   ├── UserHome.js
│       │   ├── Voting
│       │   │   ├── Voting.css
│       │   │   └── Voting.js
│       │   └── test.js
│       ├── contracts
│       │   ├── Election.json
│       │   └── Migrations.json
│       ├── getWeb3.js
│       ├── index.js
│       └── ipfsService.js
├── contracts
│   ├── Election.sol
│   └── Migrations.sol
├── migrations
│   ├── 1_initial_migration.js
│   └── 2_deploy_contracts.js
├── package-lock.json
└── truffle-config.js
