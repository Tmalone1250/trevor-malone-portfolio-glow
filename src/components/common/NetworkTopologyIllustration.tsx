export function NetworkTopologyIllustration() {
  return (
    <figure className="rounded-xl border border-[#263344] bg-[#101925] p-5">
      <svg
        viewBox="0 0 420 200"
        className="w-full h-auto"
        role="img"
        aria-label="Conceptual network segmentation and defensive AI analysis topology"
      >
        {/* Links */}
        <line x1="70" y1="100" x2="170" y2="100" stroke="#263344" strokeWidth="2" />
        <line x1="170" y1="100" x2="270" y2="55" stroke="#263344" strokeWidth="2" />
        <line x1="170" y1="100" x2="270" y2="145" stroke="#263344" strokeWidth="2" />
        <line x1="270" y1="55" x2="360" y2="100" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="270" y1="145" x2="360" y2="100" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 4" />

        {/* Nodes */}
        <rect x="20" y="78" width="90" height="44" rx="8" fill="#080D14" stroke="#263344" strokeWidth="1.5" />
        <text x="65" y="104" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="monospace">
          Edge / WAN
        </text>

        <rect x="135" y="78" width="90" height="44" rx="8" fill="#080D14" stroke="#38BDF8" strokeWidth="1.5" />
        <text x="180" y="104" textAnchor="middle" fill="#38BDF8" fontSize="11" fontFamily="monospace">
          Core / VLANs
        </text>

        <rect x="245" y="33" width="80" height="44" rx="8" fill="#080D14" stroke="#263344" strokeWidth="1.5" />
        <text x="285" y="59" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="monospace">
          Lab Segment
        </text>

        <rect x="245" y="123" width="80" height="44" rx="8" fill="#080D14" stroke="#263344" strokeWidth="1.5" />
        <text x="285" y="149" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="monospace">
          App / Host
        </text>

        <rect x="335" y="78" width="75" height="44" rx="8" fill="#080D14" stroke="#38BDF8" strokeWidth="1.5" />
        <text x="372" y="104" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="monospace">
          AI Agent
        </text>
      </svg>
      <figcaption className="mt-3 font-mono text-xs text-[#94A3B8]">
        Conceptual architecture: segmented lab topology paired with defensive AI analysis (illustrative only, not live telemetry).
      </figcaption>
    </figure>
  );
}
