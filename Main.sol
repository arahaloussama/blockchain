// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract Main {
    uint public count;

    function inc() public {
        count++;
    }

    function incBy(uint256 _x) public {
        count += _x;
    }

    function getCount() public view returns (uint) {
        return count;
    }
}
