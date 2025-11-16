// UPDATE THIS AFTER DEPLOYING YOUR CONTRACT
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

// Contract ABI - this is generated after compiling
const CONTRACT_ABI = [
  {
    inputs: [],
    stateMutability: "nonpayable",
    type: "constructor",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "artistAddress",
        type: "address",
      },
      { indexed: false, internalType: "string", name: "name", type: "string" },
    ],
    name: "ArtistRegistered",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "address",
        name: "artist",
        type: "address",
      },
      {
        indexed: false,
        internalType: "uint256",
        name: "amount",
        type: "uint256",
      },
      { indexed: false, internalType: "bool", name: "isEarly", type: "bool" },
    ],
    name: "PayoutProcessed",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "uint256",
        name: "songId",
        type: "uint256",
      },
      {
        indexed: true,
        internalType: "address",
        name: "artist",
        type: "address",
      },
      { indexed: false, internalType: "string", name: "title", type: "string" },
    ],
    name: "SongUploaded",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: "uint256",
        name: "songId",
        type: "uint256",
      },
      {
        indexed: true,
        internalType: "address",
        name: "listener",
        type: "address",
      },
    ],
    name: "StreamRecorded",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: "address", name: "user", type: "address" },
      {
        indexed: false,
        internalType: "uint256",
        name: "expiry",
        type: "uint256",
      },
    ],
    name: "Subscribed",
    type: "event",
  },
  {
    inputs: [],
    name: "artistCount",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "address", name: "", type: "address" }],
    name: "artists",
    outputs: [
      { internalType: "address", name: "walletAddress", type: "address" },
      { internalType: "string", name: "name", type: "string" },
      { internalType: "bool", name: "isRegistered", type: "bool" },
      { internalType: "uint256", name: "totalStreams", type: "uint256" },
      { internalType: "uint256", name: "earnings", type: "uint256" },
      { internalType: "uint256", name: "lastClaimed", type: "uint256" },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "address", name: "_artist", type: "address" }],
    name: "calculateEarnings",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "claimEarnings",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "currentMonthStreams",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "earlyPayoutPercent",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "emergencyWithdraw",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "getAllSongs",
    outputs: [{ internalType: "uint256[]", name: "", type: "uint256[]" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "address", name: "_artist", type: "address" }],
    name: "getArtistInfo",
    outputs: [
      { internalType: "string", name: "name", type: "string" },
      { internalType: "uint256", name: "totalStreams", type: "uint256" },
      { internalType: "uint256", name: "earnings", type: "uint256" },
      { internalType: "bool", name: "isRegistered", type: "bool" },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "_songId", type: "uint256" }],
    name: "getSongDetails",
    outputs: [
      { internalType: "string", name: "title", type: "string" },
      { internalType: "string", name: "artist", type: "string" },
      { internalType: "uint256", name: "streams", type: "uint256" },
      { internalType: "address", name: "artistAddress", type: "address" },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "address", name: "_user", type: "address" }],
    name: "isSubscribed",
    outputs: [{ internalType: "bool", name: "", type: "bool" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "lastPayoutTime",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "owner",
    outputs: [{ internalType: "address", name: "", type: "address" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "platformFeePercent",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "processMonthlyPayout",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "_songId", type: "uint256" }],
    name: "recordStream",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ internalType: "string", name: "_name", type: "string" }],
    name: "registerArtist",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "requestEarlyPayout",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "songCount",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    name: "songs",
    outputs: [
      { internalType: "uint256", name: "songId", type: "uint256" },
      { internalType: "string", name: "title", type: "string" },
      { internalType: "string", name: "artist", type: "string" },
      { internalType: "address", name: "artistAddress", type: "address" },
      { internalType: "uint256", name: "streams", type: "uint256" },
      { internalType: "string", name: "ipfsHash", type: "string" },
      { internalType: "uint256", name: "uploadedAt", type: "uint256" },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "subscribe",
    outputs: [],
    stateMutability: "payable",
    type: "function",
  },
  {
    inputs: [{ internalType: "address", name: "", type: "address" }],
    name: "subscriptionExpiry",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "subscriptionFee",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "address", name: "", type: "address" }],
    name: "subscribers",
    outputs: [{ internalType: "bool", name: "", type: "bool" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "totalSubscriptionPool",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "newFee", type: "uint256" }],
    name: "updateSubscriptionFee",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      { internalType: "string", name: "_title", type: "string" },
      { internalType: "string", name: "_ipfsHash", type: "string" },
    ],
    name: "uploadSong",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
];

let web3;
let contract;
let currentAccount;
let currentSongId = null;
let isSampleDashboard = false;

// Initialize when page loads
window.addEventListener("load", async () => {
  await init();
});

async function init() {
  if (typeof window.ethereum !== "undefined") {
    console.log("MetaMask detected!");
    web3 = new Web3(window.ethereum);

    // check if already connected
    const accounts = await web3.eth.getAccounts();
    if (accounts.length > 0) {
      await onAccountsChanged(accounts);
    }

    // listen for account changes
    window.ethereum.on("accountsChanged", onAccountsChanged);
    window.ethereum.on("chainChanged", () => window.location.reload());
  } else {
    alert("Please install MetaMask to use VibeSpace!");
  }

  setupEventListeners();
}

function setupEventListeners() {
  addClickListener("connectBtn", connectWallet);
  addClickListener("subscribeBtn", subscribe);
  addClickListener("registerArtistBtn", registerArtist);
  addClickListener("uploadSongBtn", uploadSong);
  addClickListener("claimBtn", claimEarnings);
  addClickListener("earlyPayoutBtn", requestEarlyPayout);
  addClickListener("monthlyPayoutBtn", processMonthlyPayout);
  addClickListener("playBtn", playSong);
  addClickListener("stopBtn", stopSong);

  const artistInput = document.getElementById("artistName");
  if (artistInput) {
    artistInput.addEventListener("input", (event) => {
      updateSamplePreview(event.target.value);
    });
  }
}

function addClickListener(elementId, handler) {
  const el = document.getElementById(elementId);
  if (el) {
    el.addEventListener("click", handler);
  }
}

async function connectWallet() {
  try {
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });
    await onAccountsChanged(accounts);
  } catch (error) {
    console.error("Error connecting:", error);
    alert("Failed to connect wallet");
  }
}

async function onAccountsChanged(accounts) {
  if (accounts.length === 0) {
    // disconnected
    currentAccount = null;
    document.getElementById("walletAddress").textContent = "";
    document.getElementById("connectBtn").textContent = "Connect Wallet";
    return;
  }

  currentAccount = accounts[0];
  const shortAddress =
    currentAccount.slice(0, 6) + "..." + currentAccount.slice(-4);

  // Get wallet balance
  const balance = await web3.eth.getBalance(currentAccount);
  const balanceInEth = parseFloat(web3.utils.fromWei(balance, "ether")).toFixed(4);

  document.getElementById("walletAddress").textContent = shortAddress;
  document.getElementById("walletBalance").textContent = balanceInEth + " ETH";
  document.getElementById("connectBtn").textContent = "Connected";

  // Check network - TESTNET ONLY!
  const networkId = await web3.eth.net.getId();
  await checkNetwork(networkId);

  // initialize contract
  if (CONTRACT_ADDRESS !== "YOUR_CONTRACT_ADDRESS_HERE") {
    contract = new web3.eth.Contract(CONTRACT_ABI, CONTRACT_ADDRESS);
    exitSampleDashboard();
    await loadData();
  } else {
    alert("Please deploy the contract and update CONTRACT_ADDRESS in app.js");
  }
}

async function checkNetwork(networkId) {
  const networks = {
    1: { name: "Ethereum Mainnet", isTestnet: false },
    5: { name: "Goerli Testnet", isTestnet: true },
    11155111: { name: "Sepolia Testnet", isTestnet: true },
    31337: { name: "Localhost", isTestnet: true },
    137: { name: "Polygon Mainnet", isTestnet: false },
    80001: { name: "Polygon Mumbai", isTestnet: true },
  };

  const network = networks[networkId] || {
    name: `Unknown Network (${networkId})`,
    isTestnet: false
  };

  console.log(`Connected to: ${network.name} (ID: ${networkId})`);

  // CRITICAL: Prevent mainnet usage!
  if (!network.isTestnet) {
    alert(`⚠️ WARNING: You're on ${network.name}!\n\n` +
          `This app should ONLY be used on TESTNET.\n\n` +
          `Please switch to:\n` +
          `• Sepolia Testnet (recommended)\n` +
          `• Localhost for local testing\n\n` +
          `NEVER use this on Mainnet!`);

    // Disable all buttons to prevent accidental mainnet transactions
    disableAllButtons();
    return false;
  }

  // Show network indicator
  showNetworkIndicator(network.name);
  return true;
}

function disableAllButtons() {
  const buttons = document.querySelectorAll('button:not(#connectBtn)');
  buttons.forEach(btn => {
    btn.disabled = true;
    btn.style.opacity = '0.5';
    btn.title = 'Switch to testnet to use this feature';
  });
}

function showNetworkIndicator(networkName) {
  // Create or update network indicator
  let indicator = document.getElementById('networkIndicator');
  if (!indicator) {
    indicator = document.createElement('div');
    indicator.id = 'networkIndicator';
    indicator.style.cssText = `
      position: fixed;
      top: 80px;
      right: 20px;
      background: rgba(20, 184, 166, 0.2);
      border: 1px solid rgba(20, 184, 166, 0.5);
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.85rem;
      color: #fff;
      backdrop-filter: blur(10px);
      z-index: 1000;
    `;
    document.body.appendChild(indicator);
  }
  indicator.innerHTML = `🌐 ${networkName}`;
}

async function loadData() {
  try {
    await loadStats();
    await loadSongs();
    await checkSubscription();
    await checkArtistStatus();
    await checkOwner();

    // set contract link
    const network = await web3.eth.net.getId();
    if (network == 11155111) {
      // Sepolia
      document.getElementById(
        "contractLink"
      ).innerHTML = `<a href="https://sepolia.etherscan.io/address/${CONTRACT_ADDRESS}" target="_blank">View Contract on Etherscan</a>`;
    }
  } catch (error) {
    console.error("Error loading data:", error);
  }
}

async function loadStats() {
  try {
    const artistCount = await contract.methods.artistCount().call();
    const songCount = await contract.methods.songCount().call();
    const totalStreams = await contract.methods.currentMonthStreams().call();

    document.getElementById("totalArtists").textContent = artistCount;
    document.getElementById("totalSongs").textContent = songCount;
    document.getElementById("totalStreams").textContent = totalStreams;

    // load subscription fee
    const fee = await contract.methods.subscriptionFee().call();
    const feeInEth = web3.utils.fromWei(fee, "ether");
    document.getElementById("subFee").textContent = feeInEth + " ETH";
  } catch (error) {
    console.error("Error loading stats:", error);
  }
}

async function loadSongs() {
  try {
    const songIds = await contract.methods.getAllSongs().call();
    const songsList = document.getElementById("songsList");

    if (songIds.length === 0) {
      songsList.innerHTML =
        '<p class="empty-state">No songs yet. Be the first to upload!</p>';
      return;
    }

    songsList.innerHTML = "";

    for (let i = 0; i < songIds.length; i++) {
      const songId = songIds[i];
      const song = await contract.methods.getSongDetails(songId).call();

      const songDiv = document.createElement("div");
      songDiv.className = "song-item";
      songDiv.onclick = () => selectSong(songId, song[0], song[1]);

      songDiv.innerHTML = `
                <div class="song-info-item">
                    <h4>${song[0]}</h4>
                    <p>by ${song[1]}</p>
                </div>
                <div class="song-stats">
                    ${song[2]} streams
                </div>
            `;

      songsList.appendChild(songDiv);
    }
  } catch (error) {
    console.error("Error loading songs:", error);
  }
}

function selectSong(songId, title, artist) {
  currentSongId = songId;
  document.getElementById("currentSongTitle").textContent = title;
  document.getElementById("currentArtist").textContent = "by " + artist;
  document.getElementById("playerBar").style.display = "block";
}

async function playSong() {
  if (!currentSongId) {
    alert("Select a song first!");
    return;
  }

  try {
    // check subscription
    const isSubbed = await contract.methods.isSubscribed(currentAccount).call();
    if (!isSubbed) {
      alert("Please subscribe to play music!");
      return;
    }

    // record the stream
    await contract.methods.recordStream(currentSongId).send({
      from: currentAccount,
    });

    alert("Stream recorded! (In a real app, music would play here)");

    // reload data to show updated stream count
    await loadData();
  } catch (error) {
    console.error("Error playing song:", error);
    alert("Error: " + error.message);
  }
}

function stopSong() {
  // in a real app would stop the music
  document.getElementById("playerBar").style.display = "none";
  currentSongId = null;
}

async function checkSubscription() {
  try {
    const isSubbed = await contract.methods.isSubscribed(currentAccount).call();
    const statusEl = document.getElementById("subscriptionStatus");

    if (isSubbed) {
      const expiry = await contract.methods
        .subscriptionExpiry(currentAccount)
        .call();
      const expiryDate = new Date(Number(expiry) * 1000);
      statusEl.textContent = "Active until " + expiryDate.toLocaleDateString();
      statusEl.style.color = "#28a745";
    } else {
      statusEl.textContent = "Not subscribed";
      statusEl.style.color = "#dc3545";
    }
  } catch (error) {
    console.error("Error checking subscription:", error);
  }
}

async function subscribe() {
  try {
    const fee = await contract.methods.subscriptionFee().call();

    await contract.methods.subscribe().send({
      from: currentAccount,
      value: fee,
    });

    alert("Subscribed successfully!");
    await checkSubscription();
  } catch (error) {
    console.error("Error subscribing:", error);
    alert("Error: " + error.message);
  }
}

async function checkArtistStatus() {
  try {
    const artistInfo = await contract.methods
      .getArtistInfo(currentAccount)
      .call();

    if (artistInfo[3]) {
      // isRegistered
      // show artist dashboard
      document.getElementById("artistRegister").style.display = "none";
      document.getElementById("artistDashboard").style.display = "block";

      // Basic stats
      const artistStreams = artistInfo[1];
      document.getElementById("artistStreams").textContent = artistStreams;

      const earningsEth = web3.utils.fromWei(artistInfo[2].toString(), "ether");
      document.getElementById("artistEarnings").textContent =
        earningsEth + " ETH";

      // Calculate estimated earnings
      const estimated = await contract.methods
        .calculateEarnings(currentAccount)
        .call();
      const estimatedEth = web3.utils.fromWei(estimated.toString(), "ether");
      document.getElementById("artistEstimated").textContent =
        estimatedEth + " ETH";

      // Get artist's song count
      const songCount = await getArtistSongCount(currentAccount);
      document.getElementById("artistSongCount").textContent = songCount;

      // Get subscription pool and platform data
      const pool = await contract.methods.totalSubscriptionPool().call();
      const poolEth = web3.utils.fromWei(pool.toString(), "ether");
      const platformTotalStreams = await contract.methods.currentMonthStreams().call();

      // Calculate platform share (95% goes to artists)
      const platformShare = (parseFloat(poolEth) * 0.95).toFixed(6);
      document.getElementById("platformShare").textContent = platformShare + " ETH";

      // Display subscription pool
      document.getElementById("subscriptionPool").textContent = poolEth + " ETH";

      // Calculate share percentage
      const sharePercent = platformTotalStreams > 0
        ? ((artistStreams / platformTotalStreams) * 100).toFixed(4)
        : "0";
      document.getElementById("yourSharePercent").textContent = sharePercent + "%";

      // Earnings breakdown details
      document.getElementById("totalStreamsBreakdown").textContent = artistStreams;
      document.getElementById("platformTotalStreams").textContent = platformTotalStreams;
      document.getElementById("estimatedMonthly").textContent = estimatedEth + " ETH";

      // Payout amounts
      document.getElementById("monthlyPayoutAmount").textContent = estimatedEth + " ETH";
      const earlyPayoutAmount = (parseFloat(estimatedEth) * 0.8).toFixed(6);
      document.getElementById("earlyPayoutAmount").textContent = earlyPayoutAmount + " ETH";

      // Calculate average streams per song
      const avgStreams = songCount > 0 ? Math.floor(artistStreams / songCount) : 0;
      document.getElementById("avgStreams").textContent = avgStreams;

      // Last claimed date
      const artist = await contract.methods.artists(currentAccount).call();
      const lastClaimedTimestamp = artist[5]; // lastClaimed field
      if (lastClaimedTimestamp > 0) {
        const lastClaimedDate = new Date(Number(lastClaimedTimestamp) * 1000);
        document.getElementById("lastClaimed").textContent = lastClaimedDate.toLocaleDateString();
      } else {
        document.getElementById("lastClaimed").textContent = "Never";
      }

      // Next payout date (30 days from last payout)
      const lastPayoutTime = await contract.methods.lastPayoutTime().call();
      if (lastPayoutTime > 0) {
        const nextPayout = new Date((Number(lastPayoutTime) + 30 * 24 * 60 * 60) * 1000);
        document.getElementById("nextPayoutDate").textContent =
          "Next payout: " + nextPayout.toLocaleDateString();
      } else {
        document.getElementById("nextPayoutDate").textContent =
          "Next payout: End of month";
      }

      // Load transaction history
      await loadTransactionHistory();

    } else {
      document.getElementById("artistRegister").style.display = "block";
      document.getElementById("artistDashboard").style.display = "none";
    }
  } catch (error) {
    console.error("Error checking artist:", error);
  }
}

async function getArtistSongCount(artistAddress) {
  try {
    const songIds = await contract.methods.getAllSongs().call();
    let count = 0;

    for (let i = 0; i < songIds.length; i++) {
      const song = await contract.methods.songs(songIds[i]).call();
      if (song.artistAddress.toLowerCase() === artistAddress.toLowerCase()) {
        count++;
      }
    }

    return count;
  } catch (error) {
    console.error("Error getting artist song count:", error);
    return 0;
  }
}

async function loadTransactionHistory() {
  try {
    const transactionList = document.getElementById("transactionList");
    transactionList.innerHTML = '<p class="empty-state">Loading transactions...</p>';

    // Get past events for this artist
    const events = [];

    // Get song upload events
    try {
      const uploadEvents = await contract.getPastEvents("SongUploaded", {
        filter: { artist: currentAccount },
        fromBlock: 0,
        toBlock: "latest",
      });
      uploadEvents.forEach((e) => {
        events.push({
          type: "Song Uploaded",
          title: e.returnValues.title,
          blockNumber: e.blockNumber,
          txHash: e.transactionHash,
        });
      });
    } catch (e) {
      console.log("Could not fetch upload events:", e);
    }

    // Get payout events
    try {
      const payoutEvents = await contract.getPastEvents("PayoutProcessed", {
        filter: { artist: currentAccount },
        fromBlock: 0,
        toBlock: "latest",
      });
      payoutEvents.forEach((e) => {
        const amount = web3.utils.fromWei(e.returnValues.amount.toString(), "ether");
        const isEarly = e.returnValues.isEarly;
        events.push({
          type: isEarly ? "Early Payout" : "Monthly Payout",
          amount: amount + " ETH",
          blockNumber: e.blockNumber,
          txHash: e.transactionHash,
        });
      });
    } catch (e) {
      console.log("Could not fetch payout events:", e);
    }

    // Sort by block number (most recent first)
    events.sort((a, b) => b.blockNumber - a.blockNumber);

    // Display transactions
    if (events.length === 0) {
      transactionList.innerHTML = '<p class="empty-state">No transactions yet</p>';
    } else {
      transactionList.innerHTML = "";
      const maxEvents = Math.min(events.length, 5); // Show last 5 transactions

      for (let i = 0; i < maxEvents; i++) {
        const event = events[i];
        const txDiv = document.createElement("div");
        txDiv.className = "transaction-item";

        let details = "";
        if (event.type === "Song Uploaded") {
          details = `<strong>${event.type}</strong><br>"${event.title}"`;
        } else {
          details = `<strong>${event.type}</strong><br>Amount: ${event.amount}`;
        }

        txDiv.innerHTML = `
          <div>
            ${details}
          </div>
          <div style="font-size: 0.85rem; color: #94a3b8;">
            Block: ${event.blockNumber}
          </div>
        `;

        transactionList.appendChild(txDiv);
      }
    }
  } catch (error) {
    console.error("Error loading transactions:", error);
    document.getElementById("transactionList").innerHTML =
      '<p class="empty-state">Could not load transactions</p>';
  }
}

async function registerArtist() {
  const name = document.getElementById("artistName").value;

  if (!name || name.trim() === "") {
    alert("Please enter your artist name");
    return;
  }

  if (isArtistDashboardPage()) {
    showSampleDashboard(name);
    return;
  }

  if (!contract || !currentAccount) {
    showSampleDashboard(name);
    return;
  }

  try {
    await contract.methods.registerArtist(name).send({
      from: currentAccount,
    });

    alert("Registered as artist!");
    await checkArtistStatus();
  } catch (error) {
    console.error("Error registering:", error);
    alert("Error: " + error.message);
  }
}

async function uploadSong() {
  const title = document.getElementById("songTitle").value;

  if (!title || title.trim() === "") {
    alert("Please enter song title");
    return;
  }

  if (!requireArtistConnection("upload songs")) {
    return;
  }

  try {
    // for demo, we just use a placeholder hash
    const ipfsHash = "demo-" + Date.now();

    await contract.methods.uploadSong(title, ipfsHash).send({
      from: currentAccount,
    });

    alert("Song uploaded!");
    document.getElementById("songTitle").value = "";
    await loadData();
  } catch (error) {
    console.error("Error uploading:", error);
    alert("Error: " + error.message);
  }
}

async function claimEarnings() {
  if (!requireArtistConnection("claim earnings")) {
    return;
  }

  try {
    await contract.methods.claimEarnings().send({
      from: currentAccount,
    });

    alert("Earnings claimed!");
    await checkArtistStatus();
  } catch (error) {
    console.error("Error claiming:", error);
    alert("Error: " + error.message);
  }
}

async function requestEarlyPayout() {
  if (!requireArtistConnection("request early payout")) {
    return;
  }

  if (
    !confirm(
      "Request early payout? You will receive 80% of estimated earnings."
    )
  ) {
    return;
  }

  try {
    await contract.methods.requestEarlyPayout().send({
      from: currentAccount,
    });

    alert("Early payout processed!");
    await loadData();
  } catch (error) {
    console.error("Error with early payout:", error);
    alert("Error: " + error.message);
  }
}

async function checkOwner() {
  try {
    const owner = await contract.methods.owner().call();

    if (owner.toLowerCase() === currentAccount.toLowerCase()) {
      // show admin section
      document.getElementById("adminSection").style.display = "block";

      // load pool amount
      const pool = await contract.methods.totalSubscriptionPool().call();
      const poolEth = web3.utils.fromWei(pool.toString(), "ether");
      document.getElementById("poolAmount").textContent = poolEth + " ETH";
    }
  } catch (error) {
    console.error("Error checking owner:", error);
  }
}

async function processMonthlyPayout() {
  if (!requireArtistConnection("process monthly payouts")) {
    return;
  }

  if (!confirm("Process monthly payout for all artists?")) {
    return;
  }

  try {
    await contract.methods.processMonthlyPayout().send({
      from: currentAccount,
    });

    alert("Monthly payout processed!");
    await loadData();
  } catch (error) {
    console.error("Error processing payout:", error);
    alert("Error: " + error.message);
  }
}

function updateSamplePreview(name) {
  const preview = document.getElementById("samplePreview");
  const sampleNameEl = document.getElementById("sampleArtistName");
  const streamEl = document.getElementById("sampleStreamCount");
  const earningsEl = document.getElementById("sampleEarnings");
  const payoutEl = document.getElementById("sampleNextPayout");

  if (!preview || !sampleNameEl || !streamEl || !earningsEl || !payoutEl) {
    return;
  }

  if (!name || name.trim() === "") {
    preview.style.display = "none";
    return;
  }

  const { streams, earnings, nextPayout } = getSamplePreviewData(name);
  preview.style.display = "block";
  sampleNameEl.textContent = name.trim();
  streamEl.textContent = streams;
  earningsEl.textContent = earnings;
  payoutEl.textContent = nextPayout;
}

function getSamplePreviewData(name) {
  const trimmed = name.trim();
  let seed = 0;
  for (let i = 0; i < trimmed.length; i++) {
    seed += trimmed.charCodeAt(i);
  }

  const streams = 5000 + (seed % 12000);
  const earningsValue = streams / 25000;
  const nextPayoutDays = (seed % 5) + 1;
  const nextPayout = nextPayoutDays + " days";
  const earnings = earningsValue.toFixed(2) + " ETH";

  return {
    streams: streams.toLocaleString(),
    rawStreams: streams,
    earnings,
    earningsValue,
    nextPayout,
    nextPayoutDays,
  };
}

function getSampleDashboardData(name) {
  const base = getSamplePreviewData(name);
  const rawStreams = base.rawStreams;
  const seedFactor = base.nextPayoutDays;
  const songCount = Math.max(1, (rawStreams % 4) + 1);
  const avgStreams = Math.max(1, Math.floor(rawStreams / songCount));
  const platformTotalStreams = rawStreams + (seedFactor * 1500);
  const subscriptionPool = (base.earningsValue / 0.05) || 0.02;
  const platformShare = subscriptionPool * 0.95;
  const sharePercent =
    platformTotalStreams > 0
      ? ((rawStreams / platformTotalStreams) * 100).toFixed(2)
      : "0.00";

  const estimatedMonthly = base.earningsValue || 0.05;
  const availableBalance = estimatedMonthly * 0.65;
  const earlyPayoutAmount = estimatedMonthly * 0.8;

  return {
    name: name.trim(),
    streams: base.streams,
    availableBalance: availableBalance.toFixed(3) + " ETH",
    estimatedMonthly: estimatedMonthly.toFixed(3) + " ETH",
    songCount,
    platformShare: platformShare.toFixed(3) + " ETH",
    totalStreams: rawStreams.toLocaleString(),
    platformTotalStreams: platformTotalStreams.toLocaleString(),
    sharePercent: sharePercent + "%",
    subscriptionPool: subscriptionPool.toFixed(3) + " ETH",
    avgStreams: avgStreams.toLocaleString(),
    nextPayoutLabel: "Next payout: in " + base.nextPayout,
    earlyPayoutAmount: earlyPayoutAmount.toFixed(3) + " ETH",
    monthlyPayoutAmount: availableBalance.toFixed(3) + " ETH",
  };
}

function showSampleDashboard(name) {
  const registerContainer = document.getElementById("artistRegister");
  const dashboard = document.getElementById("artistDashboard");
  if (!registerContainer || !dashboard) {
    alert("Artist dashboard elements not found.");
    return;
  }

  const data = getSampleDashboardData(name);
  isSampleDashboard = true;

  registerContainer.style.display = "none";
  dashboard.style.display = "block";

  setText("artistStreams", data.streams);
  setText("artistEarnings", data.availableBalance);
  setText("artistEstimated", data.estimatedMonthly);
  setText("artistSongCount", data.songCount);
  setText("platformShare", data.platformShare);
  setText("totalStreamsBreakdown", data.totalStreams);
  setText("platformTotalStreams", data.platformTotalStreams);
  setText("yourSharePercent", data.sharePercent);
  setText("estimatedMonthly", data.estimatedMonthly);
  setText("monthlyPayoutAmount", data.monthlyPayoutAmount);
  setText("earlyPayoutAmount", data.earlyPayoutAmount);
  setText("subscriptionPool", data.subscriptionPool);
  setText("avgStreams", data.avgStreams);
  setText("lastClaimed", "Never");
  setText("nextPayoutDate", data.nextPayoutLabel);

  const txList = document.getElementById("transactionList");
  if (txList) {
    txList.innerHTML =
      '<p class="empty-state">Connect your wallet to view on-chain transactions.</p>';
  }

  alert(
    "Demo mode enabled. Connect your wallet and register on-chain to unlock real stats."
  );
}

function exitSampleDashboard() {
  if (!isSampleDashboard) {
    return;
  }

  const registerContainer = document.getElementById("artistRegister");
  const dashboard = document.getElementById("artistDashboard");
  if (registerContainer) {
    registerContainer.style.display = "block";
  }
  if (dashboard) {
    dashboard.style.display = "none";
  }
  isSampleDashboard = false;
}

function requireArtistConnection(actionDescription) {
  if (isSampleDashboard) {
    alert("Connect your wallet and register on-chain to " + actionDescription + ".");
    return false;
  }

  if (!currentAccount || !contract) {
    alert("Connect your wallet to " + actionDescription + ".");
    return false;
  }

  return true;
}

function setText(elementId, value) {
  const el = document.getElementById(elementId);
  if (el) {
    el.textContent = value;
  }
}

function isArtistDashboardPage() {
  if (typeof window === "undefined") return false;
  return window.location.pathname.toLowerCase().includes("artist.html");
}
