const { ethers } = require('ethers');
const DocumentRegistry = require('../../artifacts/contracts/DocumentRegistry.sol/DocumentRegistry.json');

const provider = new ethers.providers.JsonRpcProvider(process.env.RPC_URL);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
const contractAddress = process.env.CONTRACT_ADDRESS;
const contract = new ethers.Contract(contractAddress, DocumentRegistryAbi.abi, wallet);

exports.registerDocumentOnChain = async (hexDocHash, ipfsCid) => {
  const tx = await contract.registerDocument(hexDocHash, ipfsCid);
  const receipt = await tx.wait();
  return { txHash: tx.hash, receipt };
};

exports.getDocumentFromChain = async (hexDocHash) => {
  const res = await contract.getDocument(hexDocHash);
  return res; // uploader, ipfsCid, timestamp
};