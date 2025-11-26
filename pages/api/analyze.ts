
import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const { address } = req.query;
  const score = Math.floor(Math.random() * 100);

  const risk =
    score > 80 ? "High" :
    score > 40 ? "Medium" :
    "Low";

  res.status(200).json({
    address,
    riskScore: score,
    riskLevel: risk,
    factors: [
      "Randomized sample output. Plug your logic here.",
      "Add RPC calls, Dune integration, heuristics, blacklists, etc."
    ]
  });
}
