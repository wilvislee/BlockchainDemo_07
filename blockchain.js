// 引入加密库（后续需安装）
const CryptoJS = require('crypto-js');

// 区块类：每个区块包含索引、时间戳、数据、前一区块哈希、自身哈希
class Block {
    constructor(index, timestamp, data, previousHash = '') {
        this.index = index; // 区块索引
        this.timestamp = timestamp; // 时间戳
        this.data = data; // 区块数据（如交易信息）
        this.previousHash = previousHash; // 前一区块的哈希
        this.hash = this.calculateHash(); // 自身哈希
    }

    // 计算区块哈希（用SHA256加密）
    calculateHash() {
        return CryptoJS.SHA256(
            this.index +
            this.previousHash +
            this.timestamp +
            JSON.stringify(this.data)
        ).toString();
    }
}

// 区块链类：管理区块链表
class Blockchain {
    constructor() {
        this.chain = [this.createGenesisBlock()]; // 初始化链，包含创世区块
    }

    // 创建创世区块（第一个区块，无前驱）
    createGenesisBlock() {
        return new Block(0, "2025-01-01", "Genesis Block", "0");
    }

    // 获取最新区块
    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    // 添加新区块到链中
    addBlock(newBlock) {
        newBlock.previousHash = this.getLatestBlock().hash; // 设置前一区块哈希
        newBlock.hash = newBlock.calculateHash(); // 重新计算自身哈希
        this.chain.push(newBlock); // 添加到链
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

// 测试代码：创建一个简单的区块链
let demoChain = new Blockchain();
demoChain.addBlock(new Block(1, "2025-01-02", { amount: 5 }));
demoChain.addBlock(new Block(2, "2025-01-03", { amount: 10 }));

// 打印区块链信息
console.log("区块链是否有效？" + demoChain.isChainValid());
console.log(JSON.stringify(demoChain, null, 2));