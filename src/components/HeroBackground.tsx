export default function HeroBackground() {
  return (
    <svg
      className="svg-background"
      xmlns="http://www.w3.org/2000/svg"
    >

      {/* AI Neural Network Elements */}
      <g className="pulse-default">
        <circle cx="15%" cy="25%" r="6" fill="rgba(0, 255, 255, 0.2)" />
        <circle cx="35%" cy="20%" r="5" fill="rgba(0, 255, 255, 0.2)" />
        <circle cx="25%" cy="35%" r="7" fill="rgba(0, 255, 255, 0.2)" />
        <line x1="15%" y1="25%" x2="35%" y2="20%" stroke="rgba(0, 255, 255, 0.15)" strokeWidth="2" />
        <line x1="15%" y1="25%" x2="25%" y2="35%" stroke="rgba(0, 255, 255, 0.15)" strokeWidth="2" />
        <line x1="35%" y1="20%" x2="25%" y2="35%" stroke="rgba(0, 255, 255, 0.15)" strokeWidth="2" />
      </g>

      {/* Drone Elements */}
      <g className="float-default" transform="translate(0, 0)">
        <g transform="translate(75%, 20%)">
          <rect x="-10" y="-5" width="20" height="10" fill="rgba(255, 0, 255, 0.2)" />
          <line x1="-10" y1="0" x2="-20" y2="-10" stroke="rgba(255, 0, 255, 0.2)" strokeWidth="2" />
          <line x1="10" y1="0" x2="20" y2="-10" stroke="rgba(255, 0, 255, 0.2)" strokeWidth="2" />
          <line x1="-10" y1="0" x2="-20" y2="10" stroke="rgba(255, 0, 255, 0.2)" strokeWidth="2" />
          <line x1="10" y1="0" x2="20" y2="10" stroke="rgba(255, 0, 255, 0.2)" strokeWidth="2" />
          <g className="rotate">
            <circle cx="-20" cy="-10" r="5" fill="none" stroke="rgba(255, 0, 255, 0.15)" strokeWidth="1" />
          </g>
          <g className="rotate">
            <circle cx="20" cy="-10" r="5" fill="none" stroke="rgba(255, 0, 255, 0.15)" strokeWidth="1" />
          </g>
        </g>
      </g>

      {/* IoT Circuit Elements */}
      <g className="blink">
        <rect x="10%" y="70%" width="30" height="30" fill="none" stroke="rgba(255, 255, 0, 0.2)" strokeWidth="2" />
        <circle cx="calc(10% + 15px)" cy="calc(70% + 15px)" r="5" fill="rgba(255, 255, 0, 0.2)" />
        <line x1="10%" y1="calc(70% + 10px)" x2="calc(10% + 30px)" y2="calc(70% + 10px)" stroke="rgba(255, 255, 0, 0.2)" strokeWidth="2" />
        <line x1="10%" y1="calc(70% + 20px)" x2="calc(10% + 30px)" y2="calc(70% + 20px)" stroke="rgba(255, 255, 0, 0.2)" strokeWidth="2" />
      </g>

      {/* CDN Network Elements */}
      <g className="data-flow" stroke="rgba(0, 255, 0, 0.2)" strokeWidth="2" fill="none">
        <path d="M 60% 70% L 75% 70% L 75% 85%" />
        <path d="M 75% 70% L 90% 75%" />
      </g>

      <g className="pulse-default">
        <rect x="60%" y="65%" width="25" height="30" fill="rgba(0, 255, 0, 0.15)" stroke="rgba(0, 255, 0, 0.2)" strokeWidth="2" />
        <line x1="60%" y1="72%" x2="85%" y2="72%" stroke="rgba(0, 255, 0, 0.2)" strokeWidth="1" />
        <line x1="60%" y1="78%" x2="85%" y2="78%" stroke="rgba(0, 255, 0, 0.2)" strokeWidth="1" />
        <circle cx="calc(60% + 8px)" cy="calc(65% + 10px)" r="2" fill="rgba(0, 255, 0, 0.3)" />
      </g>

      {/* Combined Geometric Shapes */}
      <g className="pulse-default" stroke="rgba(0, 255, 255, 0.15)" strokeWidth="2" fill="none">
        <rect x="45%" y="15%" width="20" height="20" transform="rotate(45 55% 25%)" />
      </g>

      <g className="blink" stroke="rgba(255, 255, 0, 0.15)" strokeWidth="2" fill="none">
        <polygon points="50%,60% 55%,65% 50%,70% 45%,65%" />
      </g>

      <g className="float-default" stroke="rgba(255, 0, 255, 0.15)" strokeWidth="2" fill="none">
        <polygon points="85%,45% 90%,50% 85%,55% 80%,50%" />
      </g>

      {/* Connection Nodes */}
      <g className="pulse-default">
        <circle cx="25%" cy="30%" r="3" fill="rgba(0, 255, 255, 0.3)" />
        <circle cx="75%" cy="75%" r="3" fill="rgba(0, 255, 0, 0.3)" />
      </g>

      <g className="blink">
        <circle cx="25%" cy="85%" r="3" fill="rgba(255, 255, 0, 0.3)" />
        <circle cx="50%" cy="65%" r="3" fill="rgba(255, 255, 0, 0.3)" />
      </g>

      {/* Data Flow Paths */}
      <g className="data-flow" stroke="rgba(0, 255, 0, 0.15)" strokeWidth="1" fill="none">
        <path d="M 20% 50% Q 40% 45%, 60% 50%" />
        <path d="M 30% 60% Q 50% 55%, 70% 60%" />
      </g>

      {/* Brain Pattern */}
      <g className="pulse-default" stroke="rgba(0, 255, 255, 0.1)" strokeWidth="1" fill="none">
        <path d="M 5% 45% Q 10% 40%, 15% 45% T 20% 50%" />
        <path d="M 5% 50% Q 10% 55%, 15% 50% T 20% 45%" />
      </g>

      {/* Circuit Traces */}
      <g className="blink" stroke="rgba(255, 255, 0, 0.15)" strokeWidth="2" fill="none">
        <path d="M 45% 75% L 50% 75% L 50% 80%" />
      </g>

      {/* Server Rack */}
      <g className="data-flow">
        <rect x="85%" y="60%" width="25" height="30" fill="rgba(0, 255, 0, 0.1)" stroke="rgba(0, 255, 0, 0.2)" strokeWidth="2" />
        <line x1="85%" y1="68%" x2="110%" y2="68%" stroke="rgba(0, 255, 0, 0.2)" strokeWidth="1" />
        <line x1="85%" y1="75%" x2="110%" y2="75%" stroke="rgba(0, 255, 0, 0.2)" strokeWidth="1" />
        <line x1="85%" y1="82%" x2="110%" y2="82%" stroke="rgba(0, 255, 0, 0.2)" strokeWidth="1" />
      </g>

      {/* Flight Path */}
      <g className="float-default" stroke="rgba(255, 0, 255, 0.1)" strokeWidth="1" fill="none" strokeDasharray="5 3">
        <path d="M 70% 30% Q 80% 25%, 90% 30%" />
      </g>

      {/* Additional Neural Connections */}
      <g className="pulse-default" stroke="rgba(0, 255, 255, 0.1)" strokeWidth="1" fill="none">
        <line x1="30%" y1="25%" x2="40%" y2="30%" />
        <line x1="20%" y1="30%" x2="30%" y2="35%" />
      </g>

      {/* LED Indicators */}
      <g className="blink">
        <circle cx="15%" cy="75%" r="2" fill="rgba(255, 255, 0, 0.3)" />
        <circle cx="35%" cy="95%" r="2" fill="rgba(255, 255, 0, 0.3)" />
      </g>

      {/* Network Globe */}
      <g className="data-flow" stroke="rgba(0, 255, 0, 0.1)" strokeWidth="1" fill="none">
        <circle cx="95%" cy="85%" r="10" />
        <ellipse cx="95%" cy="85%" rx="10" ry="5" />
      </g>
    </svg>
  );
}