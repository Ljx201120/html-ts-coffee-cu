import {createWalletClient, custom, createPublicClient, parseEther, formatEther, defineChain} from "https://esm.sh/viem"
import { contractAddress,  coffeeAbi } from "./constants-js.js";

const connectButton = document.getElementById("connectButton");
const fundButton = document.getElementById("fundButton");
const ethAmount = document.getElementById("ethAmount");
const balanceButton = document.getElementById("balanceButton");
const withdrawButton = document.getElementById("withdrawButton");

let walletClient
let publicClient
async function connect() {
  if (typeof window.ethereum !== "undefined") {
      walletClient = createWalletClient({
        transport: custom(window.ethereum)
      })
      await walletClient.requestAddresses()
      connectButton.innerHTML = "Connected!"
  } else {
    console.log("Please install MetaMask!")
  }
}

async function fund() {
  const ethAmountValue = ethAmount.value
  const [connectedAccount] = await walletClient.requestAddresses()
      const currentchain = await getCurrentChain(walletClient)
      publicClient = createPublicClient({
        transport: custom(window.ethereum)
      })
      const { request } = await publicClient.simulateContract({
        address: contractAddress,
        abi: coffeeAbi,
        functionName: "fund",
        account: connectedAccount,
        chain: currentchain,
        value: parseEther(ethAmountValue),
      })
      const hash = await walletClient.writeContract(request)
      console.log(`Transaction hash: ${hash}`)
}
async function getCurrentChain(client) {
  const chainId = await client.getChainId()
  const currentChain = defineChain({
    id: chainId,
    name: "Custom Chain",
    nativeCurrency: {
      name: "Ether",
      symbol: "ETH",
      decimals: 18,
    },
    rpcUrls: {
      default: {
        http: ["http://localhost:8545"],
      },
    },
  })
  return currentChain
}
async function getBalance() {
  const [connectedAccount] = await walletClient.requestAddresses()
  const currentchain = await getCurrentChain(walletClient)
      publicClient = createPublicClient({
        transport: custom(window.ethereum)
      })
  const balance = await publicClient.getBalance({
    address: contractAddress,
  })
  console.log(`Balance: ${formatEther(balance)} ETH`)
}

async function withdraw() {
  try {
    const [connectedAccount] = await walletClient.requestAddresses()
    
    if (!connectedAccount) {
      console.error("No account connected")
      return
    }
    
    const currentChain = await getCurrentChain(walletClient)
    
    publicClient = createPublicClient({
      transport: custom(window.ethereum)
    })
    
    const { request } = await publicClient.simulateContract({
      address: contractAddress,
      abi: coffeeAbi,
      functionName: "withdraw",
      account: connectedAccount,
      chain: currentChain,
      // Note: withdraw typically doesn't require a value parameter
    })
    
    const hash = await walletClient.writeContract(request)
    console.log(`Withdraw transaction hash: ${hash}`)
    
    // Optional: Wait for transaction confirmation
    const receipt = await publicClient.waitForTransactionReceipt({ hash })
    console.log("Withdraw confirmed:", receipt)
    
    return hash
    
  } catch (error) {
    console.error("Withdraw failed:", error)
    
    // Handle common errors
    if (error.message.includes("Ownable")) {
      console.error("Only the contract owner can withdraw funds")
    } else if (error.message.includes("insufficient")) {
      console.error("Insufficient balance in contract")
    }
    
    throw error
  }
}

connectButton.onclick = connect
fundButton.onclick = fund
balanceButton.onclick = getBalance
withdrawButton.onclick = withdraw
