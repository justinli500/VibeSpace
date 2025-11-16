## Open design document for technical details

https://docs.google.com/document/d/1GIfI6CuP7nGw3lTz_931rfBZ61JuQrtPumAQzX7n7jA/edit?usp=sharing

## VibeSpace

**Intro**  
VibeSpace is a simple demo of a decentralized music app: artists upload tracks, listeners subscribe, and payouts happen on-chain.

**Problem**  
Streaming payouts are opaque: artists can’t see how their money is calculated or when payments arrive. Smaller artists also don't get any reward for their work, which is a prevalent issue among centralized streaming platforms such as Apple Music and Spotify.

**Our mission**
Reward the community: let smaller artists receive payout for their work, and also let community members host songs to get paid.

**Solution**  
One smart contract handles subscriptions, stream counts, and payouts. The front end (HTML/JS) connects with MetaMask to show stats and trigger actions.

**File Structure**

- `frontend/` -> `index.html`, `stream.html`, `artist.html`, `style.css`, `app.js`, `stream-demo.js`
- `contracts/` -> `VibeSpaceBasic.sol`
- `test/` -> `VibeSpaceBasic.test.js`
- `scripts/` -> `deploy.js`
- `hardhat.config.js`, `package.json`, `package-lock.json`

**How to Run**

1. `npm install`
2. `npx hardhat compile`
3. `npx hardhat test test/VibeSpaceBasic.test.js`
4. Deploy (e.g., `npx hardhat run scripts/deploy.js --network sepolia`)
5. To start frontend:
   `cd frontend`
   `python3 -m http.server 8000`
   Open `http://localhost:8000`

**Smart Contract (VibeSpace.sol)**

- Register artists; enforce one registration per address.
- Upload songs tied to artist names.
- Pay a flat monthly subscription stored in a pool.
- Record streams only for active subscribers.
- Monthly payout distributes the pool proportionally by stream count.
- Artists claim their balance once payouts run.

**Technologies**

- Solidity 0.8.x
- Hardhat
- Using MetaMask for browser interaction

**Screenshots**
![alt text](image-1.png)

![alt text](image-2.png)

![alt text](image.png)
