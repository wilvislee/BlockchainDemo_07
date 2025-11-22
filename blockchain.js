// 引入加密库（后续需安装）
const CryptoJS = require('crypto-js');

// 新增：交易类，定义交易结构
class Transaction {
    constructor(fromAddress, toAddress, amount) {
        this.fromAddress = fromAddress;
        this.toAddress = toAddress;
        this.amount = amount;
    }
}

// 区块类：每个区块包含索引、时间戳、数据、前一区块哈希、自身哈希
class Block {
    constructor(index, timestamp, data, previousHash = '') {
        this.index = index; // 区块索引
        this.timestamp = timestamp; // 时间戳
        this.transactions = transactions; // 修改：存储交易记录而非普通数据
        this.previousHash = previousHash; // 前一区块的哈希
        this.hash = this.calculateHash(); // 自身哈希
    }

    // 计算区块哈希（用SHA256加密）
    calculateHash() {
        return CryptoJS.SHA256(
            this.index +
            this.previousHash +
            this.timestamp +
            JSON.stringify(this.transactions) // 修改：计算交易记录的哈希
        ).toString();
    }
}

// 区块链类：管理区块链表
class Blockchain {
    constructor() {
        this.chain = [this.createGenesisBlock()]; // 初始化链，包含创世区块
        this.pendingTransactions = []; // 新增：待确认的交易列表
    }

    // 创建创世区块（第一个区块，无前驱）
    createGenesisBlock() {
        return new Block(0, "2025-01-01", [], "0"); // 创世区块无交易
    }

    // 获取最新区块
    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    // 新增：添加交易到待确认列表
    addTransaction(transaction) {
        if (!transaction.fromAddress || !transaction.toAddress) {
            throw new Error("交易必须包含转出和转入地址！");
        }
        this.pendingTransactions.push(transaction);
    }

    // 新增：打包待确认交易为新区块
    minePendingTransactions() {
        const newBlock = new Block(
            this.chain.length,
            new Date().toISOString(),
            this.pendingTransactions,
            this.getLatestBlock().hash
        );
        this.chain.push(newBlock);
        this.pendingTransactions = []; // 清空待确认交易
    }


    // 验证区块链是否有效（哈希是否正确、前向引用是否一致）
    isChainValid() {
        for (let i = 1; i < this.chain.length; i++) {
            const currentBlock = this.chain[i];
            const previousBlock = this.chain[i - 1];

            // 验证当前区块哈希是否正确
            if (currentBlock.hash !== currentBlock.calculateHash()) {
                return false;
            }

            // 验证当前区块的previousHash是否等于前一区块的hash
            if (currentBlock.previousHash !== previousBlock.hash) {
                return false;
            }
        }
        return true; // 区块链有效
    }
}

// 测试交易功能
let demoChain = new Blockchain();
// 添加两笔交易
demoChain.addTransaction(new Transaction("wallet-1", "wallet-2", 5));
demoChain.addTransaction(new Transaction("wallet-2", "wallet-1", 2));
console.log("开始打包交易...");
demoChain.minePendingTransactions();
console.log("区块链是否有效？" + demoChain.isChainValid());
console.log(JSON.stringify(demoChain, null, 2));