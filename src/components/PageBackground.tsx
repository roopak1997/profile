export default function PageBackground() {
  return (
    <svg
      className="svg-background-fixed"
      xmlns="http://www.w3.org/2000/svg"
    >

      {/* Top Left - AI/Neural Network Theme */}
      <g className="float-slow">
        <circle cx="10%" cy="10%" r="40" fill="rgba(0, 255, 255, 0.12)" />
        <circle cx="10%" cy="10%" r="30" fill="none" stroke="rgba(0, 255, 255, 0.25)" strokeWidth="3" />
        <circle cx="10%" cy="10%" r="20" fill="none" stroke="rgba(0, 255, 255, 0.18)" strokeWidth="2" />
        <circle cx="10%" cy="10%" r="10" fill="rgba(0, 255, 255, 0.3)" />
      </g>

      {/* Top Right - Drone Theme */}
      <g className="float-medium">
        <rect x="85%" y="5%" width="60" height="60" fill="none" stroke="rgba(255, 0, 255, 0.2)" strokeWidth="3" transform="rotate(45 90% 10%)" />
        <rect x="87%" y="7%" width="40" height="40" fill="rgba(255, 0, 255, 0.12)" transform="rotate(45 90% 10%)" />
        <rect x="89%" y="9%" width="20" height="20" fill="rgba(255, 0, 255, 0.25)" transform="rotate(45 90% 10%)" />
      </g>

      {/* Middle Left - IoT Theme */}
      <g className="pulse-subtle">
        <rect x="5%" y="45%" width="50" height="50" fill="none" stroke="rgba(255, 255, 0, 0.25)" strokeWidth="4" />
        <circle cx="calc(5% + 25px)" cy="calc(45% + 25px)" r="15" fill="rgba(255, 255, 0, 0.15)" />
        <line x1="5%" y1="calc(45% + 15px)" x2="calc(5% + 50px)" y2="calc(45% + 15px)" stroke="rgba(255, 255, 0, 0.2)" strokeWidth="3" />
        <line x1="5%" y1="calc(45% + 35px)" x2="calc(5% + 50px)" y2="calc(45% + 35px)" stroke="rgba(255, 255, 0, 0.2)" strokeWidth="3" />
        <rect x="calc(5% + 10px)" y="calc(45% + 10px)" width="10" height="10" fill="rgba(255, 255, 0, 0.3)" />
      </g>

      {/* Middle Right - CDN Theme */}
      <g className="drift">
        <circle cx="90%" cy="50%" r="35" fill="none" stroke="rgba(0, 255, 0, 0.25)" strokeWidth="3" />
        <circle cx="90%" cy="50%" r="25" fill="none" stroke="rgba(0, 255, 0, 0.18)" strokeWidth="2" />
        <circle cx="90%" cy="50%" r="15" fill="rgba(0, 255, 0, 0.15)" />
        <line x1="90%" y1="calc(50% - 35px)" x2="90%" y2="calc(50% + 35px)" stroke="rgba(0, 255, 0, 0.2)" strokeWidth="2" />
        <line x1="calc(90% - 35px)" y1="50%" x2="calc(90% + 35px)" y2="50%" stroke="rgba(0, 255, 0, 0.2)" strokeWidth="2" />
      </g>

      {/* Bottom Left - Combined Elements */}
      <g className="float-slow" style={{ animationDelay: '-5s' }}>
        <polygon points="8%,85% 12%,88% 8%,91% 4%,88%" fill="rgba(0, 255, 255, 0.15)" stroke="rgba(0, 255, 255, 0.25)" strokeWidth="3" />
        <polygon points="15%,90% 18%,92% 15%,94% 12%,92%" fill="rgba(255, 0, 255, 0.15)" stroke="rgba(255, 0, 255, 0.25)" strokeWidth="3" />
      </g>

      {/* Bottom Right - Geometric Patterns */}
      <g className="rotate-slow">
        <rect x="88%" y="85%" width="40" height="40" fill="none" stroke="rgba(0, 255, 0, 0.2)" strokeWidth="3" />
        <rect x="90%" y="87%" width="30" height="30" fill="rgba(255, 255, 0, 0.12)" />
        <rect x="92%" y="89%" width="20" height="20" fill="rgba(0, 255, 0, 0.25)" />
      </g>

      {/* Scattered Connection Lines */}
      <g className="pulse-subtle dark:stroke-white/10" stroke="rgba(0, 0, 0, 0.08)" strokeWidth="2" fill="none">
        <path d="M 20% 20% Q 40% 15%, 60% 20%" />
        <path d="M 30% 80% Q 50% 75%, 70% 80%" />
        <path d="M 10% 50% L 20% 50%" />
        <path d="M 80% 30% L 90% 30%" />
        <path d="M 40% 60% L 60% 60%" />
        <path d="M 70% 15% L 80% 20%" />
      </g>

      {/* Floating Dots */}
      <g className="float-medium" style={{ animationDelay: '-3s' }}>
        <circle cx="25%" cy="15%" r="5" fill="rgba(0, 255, 255, 0.25)" />
        <circle cx="75%" cy="25%" r="6" fill="rgba(255, 0, 255, 0.25)" />
        <circle cx="15%" cy="70%" r="5" fill="rgba(255, 255, 0, 0.25)" />
        <circle cx="85%" cy="75%" r="6" fill="rgba(0, 255, 0, 0.25)" />
        <circle cx="50%" cy="40%" r="4" fill="rgba(0, 255, 255, 0.2)" />
        <circle cx="30%" cy="55%" r="5" fill="rgba(255, 0, 255, 0.2)" />
      </g>

      {/* Circuit-like Patterns */}
      <g className="drift dark:stroke-white/15" stroke="rgba(0, 0, 0, 0.1)" strokeWidth="3" fill="none">
        <rect x="3%" y="25%" width="30" height="20" />
        <rect x="92%" y="65%" width="25" height="20" />
        <line x1="3%" y1="35%" x2="33%" y2="35%" />
        <line x1="92%" y1="75%" x2="117%" y2="75%" />
        <circle cx="18%" cy="35%" r="3" fill="rgba(0, 0, 0, 0.15)" />
        <circle cx="104%" cy="75%" r="3" fill="rgba(0, 0, 0, 0.15)" />
      </g>

      {/* Additional Geometric Shapes */}
      <g className="pulse-subtle" style={{ animationDelay: '-4s' }}>
        <polygon points="50%,5% 52%,8% 50%,11% 48%,8%" fill="none" stroke="rgba(0, 255, 255, 0.2)" strokeWidth="3" />
        <polygon points="95%,40% 97%,43% 95%,46% 93%,43%" fill="none" stroke="rgba(255, 0, 255, 0.2)" strokeWidth="3" />
        <polygon points="5%,60% 7%,63% 5%,66% 3%,63%" fill="none" stroke="rgba(255, 255, 0, 0.2)" strokeWidth="3" />
        <polygon points="60%,85% 63%,88% 60%,91% 57%,88%" fill="rgba(0, 255, 0, 0.15)" stroke="rgba(0, 255, 0, 0.25)" strokeWidth="2" />
      </g>

      {/* Enhanced Grid Pattern */}
      <g className="dark:stroke-white/10" stroke="rgba(0, 0, 0, 0.06)" strokeWidth="1">
        <line x1="0" y1="25%" x2="100%" y2="25%" />
        <line x1="0" y1="50%" x2="100%" y2="50%" />
        <line x1="0" y1="75%" x2="100%" y2="75%" />
        <line x1="25%" y1="0" x2="25%" y2="100%" />
        <line x1="50%" y1="0" x2="50%" y2="100%" />
        <line x1="75%" y1="0" x2="75%" y2="100%" />
      </g>

      {/* Diagonal Stripes */}
      <g className="dark:stroke-white/8" stroke="rgba(0, 0, 0, 0.04)" strokeWidth="2" strokeDasharray="10 10">
        <line x1="0" y1="0" x2="20%" y2="100%" />
        <line x1="40%" y1="0" x2="60%" y2="100%" />
        <line x1="80%" y1="0" x2="100%" y2="100%" />
      </g>

      {/* Rotating Elements */}
      <g className="rotate-slow" style={{ animationDelay: '-10s' }}>
        <circle cx="40%" cy="30%" r="20" fill="none" stroke="rgba(0, 255, 255, 0.15)" strokeWidth="2" strokeDasharray="5 5" />
        <circle cx="40%" cy="30%" r="30" fill="none" stroke="rgba(0, 255, 255, 0.08)" strokeWidth="1" strokeDasharray="8 8" />
      </g>

      <g className="rotate-slow" style={{ animationDelay: '-15s', animationDirection: 'reverse' }}>
        <circle cx="65%" cy="70%" r="25" fill="none" stroke="rgba(255, 0, 255, 0.15)" strokeWidth="2" strokeDasharray="5 5" />
        <circle cx="65%" cy="70%" r="35" fill="none" stroke="rgba(255, 0, 255, 0.08)" strokeWidth="1" strokeDasharray="8 8" />
      </g>

      {/* Additional Brutalist Elements */}
      <g className="float-slow" style={{ animationDelay: '-7s' }}>
        <rect x="35%" y="20%" width="15" height="15" fill="none" stroke="rgba(255, 255, 0, 0.2)" strokeWidth="3" />
        <rect x="55%" y="55%" width="20" height="20" fill="rgba(0, 255, 255, 0.1)" stroke="rgba(0, 255, 255, 0.2)" strokeWidth="2" />
      </g>

      {/* Corner Accents */}
      <g>
        <line x1="0" y1="0" x2="5%" y2="0" stroke="rgba(0, 255, 255, 0.3)" strokeWidth="4" />
        <line x1="0" y1="0" x2="0" y2="5%" stroke="rgba(0, 255, 255, 0.3)" strokeWidth="4" />
        <line x1="95%" y1="0" x2="100%" y2="0" stroke="rgba(255, 0, 255, 0.3)" strokeWidth="4" />
        <line x1="100%" y1="0" x2="100%" y2="5%" stroke="rgba(255, 0, 255, 0.3)" strokeWidth="4" />
        <line x1="0" y1="95%" x2="0" y2="100%" stroke="rgba(255, 255, 0, 0.3)" strokeWidth="4" />
        <line x1="0" y1="100%" x2="5%" y2="100%" stroke="rgba(255, 255, 0, 0.3)" strokeWidth="4" />
        <line x1="95%" y1="100%" x2="100%" y2="100%" stroke="rgba(0, 255, 0, 0.3)" strokeWidth="4" />
        <line x1="100%" y1="95%" x2="100%" y2="100%" stroke="rgba(0, 255, 0, 0.3)" strokeWidth="4" />
      </g>
    </svg>
  );
}