import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();

  const PraiseBoard = await ethers.getContractFactory("PraiseBoard");
  const praiseBoard = await PraiseBoard.deploy(deployer.address);

  await praiseBoard.waitForDeployment();

  console.log(`PraiseBoard deployed to: ${await praiseBoard.getAddress()}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
