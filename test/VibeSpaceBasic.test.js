const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("VibeSpaceBasic", function () {
  let basic;
  let owner;
  let artist1;
  let artist2;
  let listener;
  const subFee = ethers.parseEther("0.01");

  beforeEach(async function () {
    [owner, artist1, artist2, listener] = await ethers.getSigners();
    const Basic = await ethers.getContractFactory("VibeSpaceBasic");
    basic = await Basic.deploy();
  });

  it("registers artists once and tracks count", async function () {
    await basic.connect(artist1).registerArtist("LoFi Kid");
    await basic.connect(artist2).registerArtist("Sunny Beats");

    const info = await basic.getArtistInfo(artist1.address);
    expect(info.name).to.equal("LoFi Kid");
    expect(info.isRegistered).to.equal(true);
    expect(await basic.artistCount()).to.equal(2n);

    await expect(
      basic.connect(artist1).registerArtist("Duplicate")
    ).to.be.revertedWith("already registered");
  });

  it("only lets registered artists upload songs", async function () {
    await expect(
      basic.connect(listener).uploadSong("Test", "ipfs://demo")
    ).to.be.revertedWith("must be artist");

    await basic.connect(artist1).registerArtist("LoFi Kid");
    await basic.connect(artist1).uploadSong("Morning Light", "ipfs://demo");

    const details = await basic.getSongDetails(1);
    expect(details.title).to.equal("Morning Light");
    expect(details.artistAddress).to.equal(artist1.address);
    expect(await basic.songCount()).to.equal(1n);
  });

  it("accepts subscriptions and marks listeners active", async function () {
    await basic.connect(listener).subscribe({ value: subFee });
    const isSubbed = await basic.isSubscribed(listener.address);
    expect(isSubbed).to.equal(true);
    expect(await basic.totalSubscriptionPool()).to.equal(subFee);
  });

  it("extends subscription window and keeps accumulating funds", async function () {
    await basic.connect(listener).subscribe({ value: subFee });
    const firstExpiry = await basic.subscriptionExpiry(listener.address);

    await basic.connect(listener).subscribe({ value: subFee });
    const secondExpiry = await basic.subscriptionExpiry(listener.address);

    expect(secondExpiry).to.be.gt(firstExpiry);
    expect(await basic.totalSubscriptionPool()).to.equal(subFee * 2n);
  });

  it("rejects underpaying subscriptions", async function () {
    await expect(
      basic.connect(listener).subscribe({ value: ethers.parseEther("0.0001") })
    ).to.be.revertedWith("payment too low");
  });

  it("records streams only for subscribed listeners", async function () {
    await basic.connect(artist1).registerArtist("LoFi Kid");
    await basic.connect(artist1).uploadSong("Morning Light", "ipfs://demo");

    await expect(basic.connect(listener).recordStream(1)).to.be.revertedWith(
      "subscription required"
    );

    await basic.connect(listener).subscribe({ value: subFee });
    await basic.connect(listener).recordStream(1);

    const song = await basic.getSongDetails(1);
    expect(song.streams).to.equal(1n);

    const artistInfo = await basic.getArtistInfo(artist1.address);
    expect(artistInfo.totalStreams).to.equal(1n);
    expect(await basic.currentMonthStreams()).to.equal(1n);
  });

  it("splits payouts by stream share and lets artists claim", async function () {
    await basic.connect(artist1).registerArtist("LoFi Kid");
    await basic.connect(artist2).registerArtist("Sunny Beats");
    await basic.connect(artist1).uploadSong("Track A", "ipfs://a");
    await basic.connect(artist2).uploadSong("Track B", "ipfs://b");

    await basic.connect(listener).subscribe({ value: subFee });
    await basic.connect(listener).subscribe({ value: subFee }); // extend + add funds

    // Artist1 gets 3 plays, Artist2 gets 1
    await basic.connect(listener).recordStream(1);
    await basic.connect(listener).recordStream(1);
    await basic.connect(listener).recordStream(1);
    await basic.connect(listener).recordStream(2);

    const estimate = await basic.calculateEarnings(artist1.address);
    expect(estimate).to.be.gt(0n);

    await basic.connect(owner).processMonthlyPayout();

    const postPayoutData = await basic.artists(artist1.address);
    expect(postPayoutData.earnings).to.be.gt(0n);

    await basic.connect(artist1).claimEarnings();
    const afterClaim = await basic.artists(artist1.address);
    expect(afterClaim.earnings).to.equal(0n);
    expect(afterClaim.lastClaimed).to.be.gt(0n);
  });

  it("lists uploaded songs via getAllSongs", async function () {
    await basic.connect(artist1).registerArtist("LoFi Kid");
    await basic.connect(artist1).uploadSong("Track A", "ipfs://a");
    await basic.connect(artist1).uploadSong("Track B", "ipfs://b");

    const ids = await basic.getAllSongs();
    expect(ids.length).to.equal(2);
    expect(ids[0]).to.equal(1n);
    expect(ids[1]).to.equal(2n);
  });
});
