// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract DocumentRegistry {
    struct Document {
        string ipfsHash;
        uint256 timestamp;
        address owner;
    }

    mapping(string => Document) private documents;

    event DocumentRegistered(string hash, address owner, uint256 timestamp);

    function registerDocument(string memory hash) public {
        require(bytes(documents[hash].ipfsHash).length == 0, "Already registered");
        documents[hash] = Document(hash, block.timestamp, msg.sender);
        emit DocumentRegistered(hash, msg.sender, block.timestamp);
    }

    function verifyDocument(string memory hash) public view returns (string memory, uint256, address) {
        Document memory doc = documents[hash];
        require(bytes(doc.ipfsHash).length != 0, "Document not found");
        return (doc.ipfsHash, doc.timestamp, doc.owner);
    }
}