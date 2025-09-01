const { ethers } = require("hardhat");

async function main() {
  console.log("Deploying MyToken contract...");

  // Get the contract factory
  const MyToken = await ethers.getContractFactory("MyToken");
  
  // Deploy the contract
  const myToken = await MyToken.deploy();
  
  // Wait for deployment to finish
  await myToken.waitForDeployment();
  
  const address = await myToken.getAddress();
  
  console.log("MyToken deployed to:", address);
  console.log("Contract address:", address);
  
  // Verify the deployment
  console.log("Verifying deployment...");
  
  // Get the contract name
  const name = await myToken.name();
  console.log("Contract name:", name);
  
  // Get the contract symbol
  const symbol = await myToken.symbol();
  console.log("Contract symbol:", symbol);
  
  console.log("Deployment completed successfully!");
  console.log("Update your environment files with the contract address:", address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
