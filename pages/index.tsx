
import { useState } from "react";

export default function Home() {
  const [address, setAddress] = useState("");
  const [result, setResult] = useState(null);

  const analyze = async () => {
    const res = await fetch("/api/analyze?address=" + address);
    const json = await res.json();
    setResult(json);
  };

  return (
    <div>
      <h1>🛡️ Wallet Risk Analyzer</h1>
      <p>Enter any wallet to calculate a risk profile</p>

      <input
        style={{padding:"8px",width:"320px"}}
        placeholder="0x..."
        value={address}
        onChange={(e)=>setAddress(e.target.value)}
      />
      <button style={{padding:"8px 12px",marginLeft:"8px"}} onClick={analyze}>
        Analyze
      </button>

      {result && (
        <pre style={{marginTop:"20px",background:"#111",padding:"12px"}}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
