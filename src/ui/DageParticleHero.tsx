const sparks = Array.from({ length: 42 }, (_, index) => {
  const angle = (index / 42) * Math.PI * 2;
  const radius = 132 + ((index * 17) % 22);
  return {
    x: 826 + Math.cos(angle) * radius,
    y: 258 + Math.sin(angle) * radius,
    r: 1.2 + (index % 4) * 0.55,
    delay: `${-(index % 13) * 0.17}s`,
  };
});

export function DageParticleHero() {
  return (
    <svg className="dage-particle-stage" viewBox="0 0 1180 520" role="img" aria-label="由蓝紫发光粒子组成的达哥二字">
      <defs>
        <linearGradient id="dage-spectrum" x1="160" y1="0" x2="1020" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#63b4ff" />
          <stop offset="0.44" stopColor="#ddecff" />
          <stop offset="0.72" stopColor="#b990ff" />
          <stop offset="1" stopColor="#eddcff" />
        </linearGradient>
        <pattern id="dage-dots-a" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.55" fill="url(#dage-spectrum)">
            <animate attributeName="r" values="1.1;2.05;1.1" dur="2.8s" repeatCount="indefinite" />
            <animate attributeName="opacity" values=".5;1;.5" dur="2.1s" repeatCount="indefinite" />
          </circle>
          <circle cx="6.2" cy="5.8" r="0.75" fill="#fff" opacity="0.72" />
          <animateTransform attributeName="patternTransform" type="translate" values="0 0;3 -2;0 0" dur="6s" repeatCount="indefinite" />
        </pattern>
        <pattern id="dage-dots-b" width="13" height="13" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="9" r="1.05" fill="url(#dage-spectrum)" />
          <circle cx="10" cy="3" r="1.45" fill="#fff" opacity="0.55">
            <animate attributeName="opacity" values=".18;.92;.18" dur="3.4s" repeatCount="indefinite" />
          </circle>
          <animateTransform attributeName="patternTransform" type="translate" values="0 0;-4 3;0 0" dur="8s" repeatCount="indefinite" />
        </pattern>
        <filter id="dage-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="dage-soft-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="11" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <mask id="dage-text-mask">
          <rect width="1180" height="520" fill="#000" />
          <text x="590" y="365" textAnchor="middle" fill="#fff" fontFamily="Songti SC, STSong, serif" fontSize="360" fontWeight="900" letterSpacing="-28">
            达哥
          </text>
        </mask>
      </defs>

      <g mask="url(#dage-text-mask)" filter="url(#dage-glow)">
        <rect width="1180" height="520" fill="url(#dage-dots-a)" />
        <rect width="1180" height="520" fill="url(#dage-dots-b)" opacity="0.88" />
      </g>

      <g className="dage-orbit" filter="url(#dage-soft-glow)">
        <circle cx="826" cy="258" r="139" fill="none" stroke="url(#dage-spectrum)" strokeWidth="9" strokeDasharray="2 10" strokeLinecap="round">
          <animateTransform attributeName="transform" type="rotate" from="0 826 258" to="360 826 258" dur="18s" repeatCount="indefinite" />
          <animate attributeName="stroke-width" values="6;11;6" dur="3.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="826" cy="258" r="128" fill="none" stroke="#fff" strokeOpacity="0.76" strokeWidth="3">
          <animate attributeName="r" values="125;133;125" dur="3.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values=".45;.95;.45" dur="2.4s" repeatCount="indefinite" />
        </circle>
        {sparks.map((spark, index) => (
          <circle key={index} cx={spark.x} cy={spark.y} r={spark.r} fill={index % 3 === 0 ? "#fff" : index % 2 === 0 ? "#c998ff" : "#91c8ff"}>
            <animate attributeName="opacity" values=".18;1;.18" dur={`${1.4 + (index % 5) * 0.32}s`} begin={spark.delay} repeatCount="indefinite" />
          </circle>
        ))}
      </g>
    </svg>
  );
}
