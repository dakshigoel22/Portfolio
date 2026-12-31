import type { Metadata } from "next";
import Link from "next/link";
import { Cover } from "@/components/critters/Cover";
import { FiDatabase, FiEye } from "react-icons/fi";

export const metadata: Metadata = { title: "Research" };

export default function Research() {
  return (
    <main className="page">
      <h1>Research</h1>
      <p>Peer-reviewed work.</p>
      <div className="grid">
        <div className="card reveal">
          <Cover slug="underwater-image-enhancement" chapter="see" />
          <h3><FiEye aria-hidden />Illumination-aware multi-scale attention fusion for underwater image enhancement</h3>
          <p>IEEE Transactions on Artificial Intelligence. Indian patent 202411053490. PSNR 31.83 dB.</p>
          <p><Link href="/work/underwater-image-enhancement">Case study</Link></p>
        </div>
        <div className="card reveal">
          <Cover slug="alteration-zone-mapping" chapter="see" />
          <h3><FiDatabase aria-hidden />Remote sensing and CNNs for geological alteration zone mapping</h3>
          <p>MIGARS 2024. Landsat 8/9 and ASTER data over Broken Hill, Australia.</p>
          <p><a href="https://ieeexplore.ieee.org/document/10544529" target="_blank" rel="noreferrer">Read the paper</a></p>
          <p><Link href="/work/alteration-zone-mapping">Case study</Link></p>
        </div>
      </div>
      <h2>In progress</h2>
      <div className="grid">
        <div className="card reveal">
          <Cover slug="underwater-3d-reconstruction" chapter="see" />
          <h3>Underwater 3D reconstruction</h3>
          <p>Perception and Robotics Group, UMD. Adapting VGGT to underwater scenes.</p>
          <p><Link href="/work/underwater-3d-reconstruction">Case study</Link></p>
        </div>
      </div>
    </main>
  );
}
