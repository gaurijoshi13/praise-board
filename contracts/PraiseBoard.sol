// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract PraiseBoard {
    struct Tip {
        address supporter;
        uint256 amount;
        string note;
        uint256 timestamp;
    }

    Tip[] private tips;

    address public owner;
    bool private locked;

    event Tipped(
        address indexed supporter,
        uint256 amount,
        string note,
        uint256 timestamp
    );

    error InvalidNoteLength();
    error ZeroTipAmount();
    error WithdrawFailed();
    error NotOwner();
    error ReentrancyGuardReentrantCall();

    modifier onlyOwner() {
        if (msg.sender != owner) {
            revert NotOwner();
        }
        _;
    }

    modifier nonReentrant() {
        if (locked) {
            revert ReentrancyGuardReentrantCall();
        }
        locked = true;
        _;
        locked = false;
    }

    constructor(address _owner) {
        owner = _owner;
    }

    function tip(string calldata note) external payable {
        if (msg.value == 0) {
            revert ZeroTipAmount();
        }

        if (bytes(note).length > 200) {
            revert InvalidNoteLength();
        }

        tips.push(
            Tip({
                supporter: msg.sender,
                amount: msg.value,
                note: note,
                timestamp: block.timestamp
            })
        );

        emit Tipped(msg.sender, msg.value, note, block.timestamp);
    }

    function withdraw() external onlyOwner nonReentrant {
        uint256 balance = address(this).balance;

        (bool success, ) = owner.call{value: balance}("");
        if (!success) {
            revert WithdrawFailed();
        }
    }
}
