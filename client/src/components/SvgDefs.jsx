// Shared SVG symbols: the H2 Crew leaf logo and a placeholder scene.
export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <symbol id="logo" viewBox="30 50 240 106">
        <path d="M0 0 C6 -16 22 -22 34 -20 C30 -6 16 4 0 0 Z" fill="#E2A21A" transform="translate(90 86) rotate(-18)" />
        <text x="150" y="144" textAnchor="middle" fontFamily="Outfit, sans-serif" fontWeight="800" fontSize="64" letterSpacing="-2" fill="currentColor">
          H2<tspan fill="#E2A21A">Crew</tspan>
        </text>
      </symbol>
      <symbol id="scene" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">
        <circle cx="590" cy="190" r="110" fill="#FFF3C9" opacity=".85" />
        <circle cx="590" cy="190" r="170" fill="#FFF3C9" opacity=".18" />
        <path d="M0 330 Q180 250 380 310 T800 280 V500 H0Z" fill="#73B455" opacity=".9" />
        <path d="M0 400 Q240 330 470 380 T800 360 V500 H0Z" fill="#2F7A40" />
      </symbol>
    </svg>
  );
}
