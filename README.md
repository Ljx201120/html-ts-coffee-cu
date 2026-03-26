# Buy Me a Coffee (FundMe) Web3 Frontend

一个基于 HTML, TypeScript 和 Viem 构建的极简 Web3 前端应用，用于与 Solidity 智能合约进行交互。

## 项目概述

本项目是一个去中心化应用 (dApp) 的前端示例，旨在演示如何通过浏览器与部署在区块链上的 `FundMe` 合约进行交互。用户可以连接钱包、查看合约余额、向合约捐赠 ETH 以及（合约所有者）提取资金。

## 核心功能

- **Connect Wallet**: 连接 MetaMask 或其他符合标准的以太坊浏览器钱包。
- **Buy Coffee (Fund)**: 向合约存入指定数量的 ETH。
- **Get Balance**: 实时查询智能合约中当前的 ETH 余额。
- **Withdraw**: 合约所有者可以将资金提取到其钱包。
- **Get Addresses Funded Amount**: 查询特定地址的捐赠记录。

## 技术栈

- **Frontend**: [HTML](index.html)
- **Language**: [TypeScript](index-ts.ts)
- **Web3 Library**: [viem](https://viem.sh/) (轻量级、类型安全的以太坊交互库)
- **Build Tool**: [Vite](https://vitejs.dev/)

## 合约信息

- **Contract Address**: `0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512`
- **ABI**: 详见 [constants-ts.ts](constants-ts.ts)

## 快速开始

### 1. 安装依赖

确保你已经安装了 Node.js，然后运行：

```bash
pnpm install
```

### 2. 运行开发服务器

使用 Vite 启动本地开发环境：

```bash
npx vite
```

默认情况下，应用将在 `http://localhost:5173` 运行。

### 3. 配置钱包

1. 确保浏览器已安装 MetaMask。
2. 将网络连接到合约所在的区块链网络（如本地 Anvil 节点）。
3. 点击页面上的 **Connect** 按钮开始交互。

## 文件结构

- `index.html`: 主页面入口。
- `index-ts.ts`: TypeScript 逻辑，处理 Web3 交互和 DOM 事件。
- `constants-ts.ts`: 包含合约地址和 ABI。
- `fundme-anvil.json`: Anvil 本地测试节点的合约配置信息。
- `tsconfig.json`: TypeScript 配置文件。
