pragma solidity ^0.8.20;

contract VibeSpaceBasic {
    address public owner;
    uint256 public subscriptionFee = 0.01 ether;
    uint256 public totalSubscriptionPool;
    uint256 public currentMonthStreams;
    uint256 public songCount;
    uint256 public artistCount;

    struct Artist {
        string name;
        bool isRegistered;
        uint256 totalStreams;
        uint256 earnings;
        uint256 lastClaimed;
    }

    struct Song {
        uint256 songId;
        string title;
        string artist;
        address artistAddress;
        uint256 streams;
        uint256 uploadedAt;
    }

    mapping(address => Artist) public artists;
    mapping(uint256 => Song) public songs;
    mapping(address => bool) public subscribers;
    mapping(address => uint256) public subscriptionExpiry;
    address[] public artistList;

    event ArtistRegistered(address indexed artist, string name);
    event SongUploaded(uint256 indexed songId, string title, address indexed artist);
    event Subscribed(address indexed listener, uint256 expiry);
    event StreamRecorded(uint256 indexed songId, address indexed listener);
    event EarningsClaimed(address indexed artist, uint256 amount);

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "not authorized");
        _;
    }

    // Important Artist + Song functions

    function registerArtist(string calldata _name) external {
        require(!artists[msg.sender].isRegistered, "already registered");
        require(bytes(_name).length > 0, "name required");

        artists[msg.sender] = Artist({
            name: _name,
            isRegistered: true,
            totalStreams: 0,
            earnings: 0,
            lastClaimed: 0
        });

        artistList.push(msg.sender);
        artistCount++;

        emit ArtistRegistered(msg.sender, _name);
    }

    function uploadSong(string calldata _title, string calldata /* _ipfsHash */) external {
        require(artists[msg.sender].isRegistered, "must be artist");
        require(bytes(_title).length > 0, "title required");

        songCount++;
        songs[songCount] = Song({
            songId: songCount,
            title: _title,
            artist: artists[msg.sender].name,
            artistAddress: msg.sender,
            streams: 0,
            uploadedAt: block.timestamp
        });

        emit SongUploaded(songCount, _title, msg.sender);
    }

    // Subscriptions + Streams 

    function subscribe() external payable {
        require(msg.value >= subscriptionFee, "payment too low");

        uint256 newExpiry = block.timestamp + 30 days;
        if (subscriptionExpiry[msg.sender] > block.timestamp) {
            newExpiry = subscriptionExpiry[msg.sender] + 30 days;
        }

        subscribers[msg.sender] = true;
        subscriptionExpiry[msg.sender] = newExpiry;
        totalSubscriptionPool += msg.value;

        emit Subscribed(msg.sender, newExpiry);
    }

    function recordStream(uint256 _songId) external {
        require(isSubscribed(msg.sender), "subscription required");
        require(_songId > 0 && _songId <= songCount, "invalid song");

        Song storage song = songs[_songId];
        song.streams += 1;

        Artist storage artist = artists[song.artistAddress];
        artist.totalStreams += 1;
        currentMonthStreams += 1;

        emit StreamRecorded(_songId, msg.sender);
    }

    // Earnings + Payouts

    function calculateEarnings(address _artist) public view returns (uint256) {
        if (currentMonthStreams == 0) {
            return 0;
        }

        uint256 artistStreams = artists[_artist].totalStreams;
        return (totalSubscriptionPool * artistStreams) / currentMonthStreams;
    }

    function processMonthlyPayout() external onlyOwner {
        require(currentMonthStreams > 0, "no streams recorded");
        require(totalSubscriptionPool > 0, "no funds");

        uint256 pool = totalSubscriptionPool;

        for (uint256 i = 0; i < artistList.length; i++) {
            address artistAddr = artistList[i];
            uint256 artistStreams = artists[artistAddr].totalStreams;
            if (artistStreams == 0) continue;

            uint256 payout = (pool * artistStreams) / currentMonthStreams;
            artists[artistAddr].earnings += payout;
            artists[artistAddr].totalStreams = 0;
        }

        totalSubscriptionPool = 0;
        currentMonthStreams = 0;
    }

    function claimEarnings() external {
        Artist storage artist = artists[msg.sender];
        require(artist.isRegistered, "not artist");

        uint256 amount = artist.earnings;
        require(amount > 0, "nothing to claim");

        artist.earnings = 0;
        artist.lastClaimed = block.timestamp;

        payable(msg.sender).transfer(amount);
        emit EarningsClaimed(msg.sender, amount);
    }

    // Read Helpers for Frontend

    function isSubscribed(address _user) public view returns (bool) {
        return subscribers[_user] && subscriptionExpiry[_user] > block.timestamp;
    }

    function getSongDetails(uint256 _songId)
        external
        view
        returns (string memory title, string memory artist, uint256 streams, address artistAddress)
    {
        Song memory song = songs[_songId];
        return (song.title, song.artist, song.streams, song.artistAddress);
    }

    function getArtistInfo(address _artist)
        external
        view
        returns (string memory name, uint256 totalStreams, uint256 earnings, bool isRegistered)
    {
        Artist memory artist = artists[_artist];
        return (artist.name, artist.totalStreams, artist.earnings, artist.isRegistered);
    }

    function getAllSongs() external view returns (uint256[] memory) {
        uint256[] memory ids = new uint256[](songCount);
        for (uint256 i = 0; i < songCount; i++) {
            ids[i] = i + 1;
        }
        return ids;
    }
}
