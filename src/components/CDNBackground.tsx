export default function CDNBackground() {
  return (
    <svg
      className="svg-background"
      xmlns="http://www.w3.org/2000/svg"
    >

      {/* Server Nodes */}
      <g className="pulse-grow">
        <rect x="10%" y="20%" width="40" height="50" fill="rgba(0, 0, 0, 0.25)" stroke="rgba(0, 0, 0, 0.3)" strokeWidth="2" />
        <line x1="10%" y1="30%" x2="calc(10% + 40px)" y2="30%" stroke="rgba(0, 0, 0, 0.3)" strokeWidth="2" />
        <line x1="10%" y1="40%" x2="calc(10% + 40px)" y2="40%" stroke="rgba(0, 0, 0, 0.3)" strokeWidth="2" />
        <line x1="10%" y1="50%" x2="calc(10% + 40px)" y2="50%" stroke="rgba(0, 0, 0, 0.3)" strokeWidth="2" />
        <circle cx="calc(10% + 10px)" cy="calc(20% + 15px)" r="3" fill="rgba(0, 0, 0, 0.4)" />
      </g>

      <g className="pulse-grow" style={{ animationDelay: '-0.5s' }}>
        <rect x="45%" y="15%" width="40" height="50" fill="rgba(0, 0, 0, 0.25)" stroke="rgba(0, 0, 0, 0.3)" strokeWidth="2" />
        <line x1="45%" y1="25%" x2="calc(45% + 40px)" y2="25%" stroke="rgba(0, 0, 0, 0.3)" strokeWidth="2" />
        <line x1="45%" y1="35%" x2="calc(45% + 40px)" y2="35%" stroke="rgba(0, 0, 0, 0.3)" strokeWidth="2" />
        <line x1="45%" y1="45%" x2="calc(45% + 40px)" y2="45%" stroke="rgba(0, 0, 0, 0.3)" strokeWidth="2" />
        <circle cx="calc(45% + 10px)" cy="calc(15% + 15px)" r="3" fill="rgba(0, 0, 0, 0.4)" />
      </g>

      <g className="pulse-grow" style={{ animationDelay: '-1s' }}>
        <rect x="75%" y="25%" width="40" height="50" fill="rgba(0, 0, 0, 0.25)" stroke="rgba(0, 0, 0, 0.3)" strokeWidth="2" />
        <line x1="75%" y1="35%" x2="calc(75% + 40px)" y2="35%" stroke="rgba(0, 0, 0, 0.3)" strokeWidth="2" />
        <line x1="75%" y1="45%" x2="calc(75% + 40px)" y2="45%" stroke="rgba(0, 0, 0, 0.3)" strokeWidth="2" />
        <line x1="75%" y1="55%" x2="calc(75% + 40px)" y2="55%" stroke="rgba(0, 0, 0, 0.3)" strokeWidth="2" />
        <circle cx="calc(75% + 10px)" cy="calc(25% + 15px)" r="3" fill="rgba(0, 0, 0, 0.4)" />
      </g>

      {/* Network Connection Lines */}
      <g className="data-flow" stroke="rgba(0, 0, 0, 0.2)" strokeWidth="2" fill="none">
        <path d="M 30% 45% L 45% 40%" />
        <path d="M 65% 40% L 75% 50%" />
        <path d="M 30% 45% Q 50% 60%, 75% 50%" />
        <line x1="30%" y1="45%" x2="30%" y2="75%" />
        <line x1="65%" y1="40%" x2="65%" y2="70%" />
      </g>

      {/* Data Flow Arrows */}
      <g fill="rgba(0, 0, 0, 0.2)">
        <polygon points="42%,40% 45%,38% 45%,42%" />
        <polygon points="72%,50% 75%,48% 75%,52%" />
      </g>

      {/* Cloud Infrastructure */}
      <g className="cloud-float" stroke="rgba(0, 0, 0, 0.2)" strokeWidth="2" fill="none">
        <path d="M 15% 80% Q 20% 75%, 25% 80% Q 30% 75%, 35% 80% L 35% 90% L 15% 90% Z" />
        <path d="M 60% 75% Q 65% 70%, 70% 75% Q 75% 70%, 80% 75% L 80% 85% L 60% 85% Z" />
      </g>

      {/* Network Nodes */}
      <g fill="rgba(0, 0, 0, 0.3)">
        <circle cx="30%" cy="45%" r="6" />
        <circle cx="65%" cy="40%" r="6" />
        <circle cx="30%" cy="75%" r="5" />
        <circle cx="65%" cy="70%" r="5" />
      </g>

      {/* Router/Switch Icons */}
      <g stroke="rgba(0, 0, 0, 0.25)" strokeWidth="2" fill="rgba(0, 0, 0, 0.15)">
        <rect x="25%" y="70%" width="30" height="20" />
        <circle cx="calc(25% + 8px)" cy="calc(70% + 10px)" r="2" fill="rgba(0, 0, 0, 0.3)" />
        <circle cx="calc(25% + 15px)" cy="calc(70% + 10px)" r="2" fill="rgba(0, 0, 0, 0.3)" />
        <circle cx="calc(25% + 22px)" cy="calc(70% + 10px)" r="2" fill="rgba(0, 0, 0, 0.3)" />
      </g>

      <g stroke="rgba(0, 0, 0, 0.25)" strokeWidth="2" fill="rgba(0, 0, 0, 0.15)">
        <rect x="60%" y="65%" width="30" height="20" />
        <circle cx="calc(60% + 8px)" cy="calc(65% + 10px)" r="2" fill="rgba(0, 0, 0, 0.3)" />
        <circle cx="calc(60% + 15px)" cy="calc(65% + 10px)" r="2" fill="rgba(0, 0, 0, 0.3)" />
        <circle cx="calc(60% + 22px)" cy="calc(65% + 10px)" r="2" fill="rgba(0, 0, 0, 0.3)" />
      </g>

      {/* Data Packets */}
      <g className="pulse-grow" fill="rgba(0, 0, 0, 0.2)">
        <rect x="35%" y="42%" width="8" height="8" />
        <rect x="68%" y="45%" width="8" height="8" />
        <rect x="32%" y="60%" width="6" height="6" />
      </g>

      {/* Globe/Network Symbol */}
      <g stroke="rgba(0, 0, 0, 0.15)" strokeWidth="2" fill="none">
        <circle cx="50%" cy="85%" r="15" />
        <ellipse cx="50%" cy="85%" rx="15" ry="8" />
        <ellipse cx="50%" cy="85%" rx="8" ry="15" />
        <line x1="50%" y1="70%" x2="50%" y2="100%" />
      </g>
    </svg>
  );
}