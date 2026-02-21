// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Identity {

    struct User {
        string name;
        string faceHash;
        bool exists;
    }

    mapping(address => User) public users;

    // Register user
    function registerUser(string memory _name, string memory _faceHash) public {
        require(!users[msg.sender].exists, "User already exists");

        users[msg.sender] = User({
            name: _name,
            faceHash: _faceHash,
            exists: true
        });
    }

    // Get user details
    function getUser(address _addr)
        public
        view
        returns (string memory, string memory)
    {
        require(users[_addr].exists, "User not found");
        return (users[_addr].name, users[_addr].faceHash);
    }
}
