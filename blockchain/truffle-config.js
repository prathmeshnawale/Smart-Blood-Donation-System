module.exports = {
  networks: {
    development: {
      host: "127.0.0.1",
      port: 8545,
      network_id: "*",
      gas: 6000000
    }
  },

  compilers: {
    solc: {
      version: "0.8.0",   // VERY IMPORTANT: force stable version
      settings: {
        optimizer: {
          enabled: true,
          runs: 200
        }
      }
    }
  }
};
