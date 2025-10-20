import { ethers } from "ethers";
import fs from "fs";
import dotenv from "dotenv";
dotenv.config();

async function main() {
  const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
  const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

  const abi = fs.readFileSync("Main_sol_Main.abi", "utf8");
  const binary = fs.readFileSync("Main_sol_Main.bin", "utf8");

  console.log("Deploying contract...");
  const mainFactory = new ethers.ContractFactory(abi, binary, wallet);
  const mainContract = await mainFactory.deploy();
  await mainContract.waitForDeployment();

  // Getting the address of the contract
  const contractAddress = await mainContract.getAddress();
  console.log(`Contract address is: ${contractAddress}`);

  let nonce = await wallet.getNonce();

  // Call count vatiable
  let currentCount = await mainContract.count();
  console.log(`Current count value: ${currentCount}`);

  // Call inc function
  console.log("Calling inc function...");
  const txInc = await mainContract.inc({ nonce });
  await txInc.wait();
  nonce++;

  // Check updated count value
  currentCount = await mainContract.count();
  console.log(`Updated count value: ${currentCount}`);

  // Call incBy function
  console.log("Calling incBy function...");
  const txIncBy = await mainContract.incBy(9, { nonce });
  await txIncBy.wait();
  nonce++;

  // Check updated count value after incBy func!
  currentCount = await mainContract.count();
  console.log(`Updated count value after incBy func! ${currentCount}`);

  // Now the fianl call tx of inc func!
  const txFinalInc = await mainContract.inc({ nonce });
  await txFinalInc.wait();

  // Check the final value of count!
  currentCount = await mainContract.count();
  console.log(`The final result is : ${currentCount}`);
}

main().catch(console.error);
