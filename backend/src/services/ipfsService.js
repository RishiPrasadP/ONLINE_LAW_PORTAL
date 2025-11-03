const ipfsClient = require('ipfs-http-client');

const ipfs = ipfsClient.create({ url: process.env.IPFS_API_URL || 'https://ipfs.infura.io:5001/api/v0' });

exports.uploadBuffer = async (buffer) => {
  const added = await ipfs.add(buffer);
  return added.cid.toString();
};