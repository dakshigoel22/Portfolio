import type { Metadata } from "next";
import { FiDatabase, FiEye } from "react-icons/fi";

export const metadata: Metadata = { title: "Research" };

export default function Research() {
  return (
    <main className="page">
      <h1>Research</h1>
      <p>Peer-reviewed work.</p>
      <div className="grid">
        <div className="card reveal">
          <h3><FiEye aria-hidden />Illumination-aware multi-scale attention fusion for underwater image enhancement</h3>
          <p>IEEE Transactions on Artificial Intelligence. Indian patent 202411053490. PSNR 31.83 dB.</p>
        </div>
        <div className="card reveal">
          <h3><FiDatabase aria-hidden />Remote sensing and CNNs for geological alteration zone mapping</h3>
          <p>MIGARS 2024. Landsat 8/9 and ASTER data over Broken Hill, Australia.</p>
          <p><a href="https://ieeexplore.ieee.org/document/10544529" target="_blank" rel="noreferrer">Read the paper</a></p>
        </div>
      </div>
    </main>
  );
}
