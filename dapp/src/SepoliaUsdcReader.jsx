import { useState, useEffect } from "react";
import { ethers } from "ethers";

const contractAddress = "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238";
const abi = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address account) view returns (uint256)"
];

function SepoliaUsdcReader({ provider }) {
  const [name, setName] = useState("");
  const [symbol, setSymbol] = useState("");
  const [decimals, setDecimals] = useState(0);
  const [totalSupply, setTotalSupply] = useState("0");
  const [address, setAddress] = useState("");
  const [balance, setBalance] = useState("0");

  useEffect(() => {
    async function updateTokenState() {
      const contract = new ethers.Contract(contractAddress, abi, provider);
      const name = await contract.name();
      const symbol = await contract.symbol();
      const decimals = await contract.decimals();
      const totalSupply = await contract.totalSupply();
      setName(name);
      setSymbol(symbol);
      setDecimals(Number(decimals));
      setTotalSupply(ethers.formatUnits(totalSupply, decimals));
    }
    updateTokenState();
  }, [provider]);

  async function onChange(evt) {
    const address = evt.target.value;
    setAddress(address);
    try {
      const contract = new ethers.Contract(contractAddress, abi, provider);
      const balance = await contract.balanceOf(address);
      setBalance(ethers.formatUnits(balance, decimals || 6));
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="container">
      <h1>Sepolia USDC</h1>
      <div className="balance">Name: {name}</div>
      <div className="balance">Symbol: {symbol}</div>
      <div className="balance">Decimals: {decimals}</div>
      <div className="balance">Total Supply: {totalSupply}</div>
      <label>
        Address:
        <input placeholder="Type any address" value={address} onChange={onChange}></input>
      </label>
      <div className="balance">Balance: {balance} {symbol}</div>
    </div>
  );
}

export default SepoliaUsdcReader;
