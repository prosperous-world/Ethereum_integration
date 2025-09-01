// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

contract MyToken is ERC721, Ownable {
    using Counters for Counters.Counter;
    Counters.Counter private _tokenIds;

    struct TokenMetadata {
        string name;
        string description;
        string imageURI;
        uint256 createdAt;
    }

    mapping(uint256 => TokenMetadata) private _tokenMetadata;
    mapping(address => uint256[]) private _userTokens;

    event TokenMinted(uint256 indexed tokenId, address indexed owner, string name);

    constructor() ERC721("MyToken", "MTK") {}

    function mintToken(
        string memory name,
        string memory description,
        string memory imageURI
    ) public returns (uint256) {
        _tokenIds.increment();
        uint256 newTokenId = _tokenIds.current();

        _mint(msg.sender, newTokenId);
        
        _tokenMetadata[newTokenId] = TokenMetadata({
            name: name,
            description: description,
            imageURI: imageURI,
            createdAt: block.timestamp
        });

        _userTokens[msg.sender].push(newTokenId);

        emit TokenMinted(newTokenId, msg.sender, name);
        return newTokenId;
    }

    function getTokenMetadata(uint256 tokenId) public view returns (TokenMetadata memory) {
        require(_exists(tokenId), "Token does not exist");
        return _tokenMetadata[tokenId];
    }

    function getUserTokens(address user) public view returns (uint256[] memory) {
        return _userTokens[user];
    }

    function getTotalSupply() public view returns (uint256) {
        return _tokenIds.current();
    }
}
