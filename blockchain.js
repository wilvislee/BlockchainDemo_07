// 引入加密库（后续需安装）
const CryptoJS = require('crypto-js');

// 交易类，定义交易结构 --保留交易类（来自feature-transaction）
class Transaction {
    constructor(fromAddress, toAddress, amount) {
        this.fromAddress = fromAddress;
        this.toAddress = toAddress;
        this.amount = amount;
    }
}

// 区块类：每个区块包含索引、时间戳、数据、前一区块哈希、自身哈希
class Block {
    // 合并构造函数：保留nonce（挖矿），将data改为transactions（交易）
    constructor(index, timestamp, data, previousHash = '') {
        this.index = index; // 区块索引
        this.timestamp = timestamp; // 时间戳
        this.transactions = transactions; // 修改：存储交易记录而非普通数据
        this.previousHash = previousHash; // 前一区块的哈希
        this.nonce = 0; // 新增：随机数，用于挖矿
        this.hash = this.calculateHash(); // 自身哈希
    }

    // 计算区块哈希（用SHA256加密）
    calculateHash() {
        // 合并哈希计算：包含transactions和nonce
        return CryptoJS.SHA256(
            this.index +
            this.previousHash +
            this.timestamp +
            JSON.stringify(this.transactions) +
            this.nonce // 新增：包含nonce计算哈希
        ).toString();
    }
    //挖矿方法，传入难度值 -- 保留挖矿方法（来自feature-mining）
    mineBlock(difficulty) {
        while (this.hash.substring(0, difficulty) !== Array(difficulty + 1).join("0")) {
            this.nonce++;
            this.hash = this.calculateHash();
        }
        console.log(`区块挖矿成功：${this.hash}`);
    }
}



// 区块链类：管理区块链表
class Blockchain {
    constructor() {
        this.chain = [this.createGenesisBlock()]; // 初始化链，包含创世区块
        this.difficulty = 2; // 挖矿难度（数值越大，挖矿越难）（来自feature-mining）
        this.miningReward = 10; // 挖矿奖励数量（来自feature-mining）
        this.pendingTransactions = []; // 待确认的交易列表（来自feature-transaction）
    }

    // 创建创世区块（第一个区块，无前驱）
    createGenesisBlock() {
        return new Block(0, "2025-01-01", [], "0"); // 创世区块无交易
    }

    // 获取最新区块
    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    // 添加交易到待确认列表 -- 保留添加交易方法（来自feature-transaction）
    addTransaction(transaction) {
        if (!transaction.fromAddress || !transaction.toAddress) {
            throw new Error("交易必须包含转出和转入地址！");
        }
        this.pendingTransactions.push(transaction);
    }

    // 打包待确认交易为新区块 -- 合并挖矿方法：挖矿同时打包交易+发放奖励（核心融合）
    minePendingTransactions(miningRewardAddress) {
        const newBlock = new Block(
            this.chain.length,
            new Date().toISOString(),
            this.pendingTransactions, // 打包待确认交易
            this.getLatestBlock().hash
        );
        newBlock.mineBlock(this.difficulty); // 执行挖矿
        this.chain.push(newBlock);
        // 发放挖矿奖励（新增一笔奖励交易）
        this.pendingTransactions = [
            new Transaction(null, miningRewardAddress, this.miningReward)
        ];
    }


    // 验证区块链是否有效（哈希是否正确、前向引用是否一致）-- 保留区块链验证方法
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

// 测试融合后的功能：添加交易+挖矿+奖励
let demoChain = new Blockchain();
demoChain.addTransaction(new Transaction("wallet-1", "wallet-2", 5));
demoChain.addTransaction(new Transaction("wallet-2", "wallet-1", 2));
console.log("开始挖矿并打包交易...");
demoChain.minePendingTransactions("miner-wallet-07");
console.log("区块链是否有效？" + demoChain.isChainValid());
console.log(JSON.stringify(demoChain, null, 2));