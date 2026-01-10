export default function DroneBackground() {
  return (
    <svg
      className="svg-background"
      xmlns="http://www.w3.org/2000/svg"
    >

      {/* Flight Paths */}
      <g className="data-flow" stroke="rgba(0, 0, 0, 0.15)" strokeWidth="2" fill="none">
        <path d="M 10% 30% Q 30% 20%, 50% 30% T 90% 30%" />
        <path d="M 15% 60% Q 40% 50%, 60% 60% T 85% 60%" />
        <path d="M 20% 80% Q 50% 70%, 70% 80%" />
      </g>

      {/* Drone Silhouette 1 */}
      <g className="fly" transform="translate(0, 0)">
        <g transform="translate(15%, 25%)">
          {/* Drone body */}
          <rect x="-15" y="-8" width="30" height="16" fill="rgba(0, 0, 0, 0.25)" />
          {/* Arms */}
          <line x1="-15" y1="0" x2="-30" y2="-15" stroke="rgba(0, 0, 0, 0.25)" strokeWidth="3" />
          <line x1="15" y1="0" x2="30" y2="-15" stroke="rgba(0, 0, 0, 0.25)" strokeWidth="3" />
          <line x1="-15" y1="0" x2="-30" y2="15" stroke="rgba(0, 0, 0, 0.25)" strokeWidth="3" />
          <line x1="15" y1="0" x2="30" y2="15" stroke="rgba(0, 0, 0, 0.25)" strokeWidth="3" />
          {/* Propellers */}
          <g className="rotate">
            <circle cx="-30" cy="-15" r="8" fill="none" stroke="rgba(0, 0, 0, 0.2)" strokeWidth="2" />
            <line x1="-30" y1="-23" x2="-30" y2="-7" stroke="rgba(0, 0, 0, 0.2)" strokeWidth="2" />
          </g>
          <g className="rotate">
            <circle cx="30" cy="-15" r="8" fill="none" stroke="rgba(0, 0, 0, 0.2)" strokeWidth="2" />
            <line x1="30" y1="-23" x2="30" y2="-7" stroke="rgba(0, 0, 0, 0.2)" strokeWidth="2" />
          </g>
          <g className="rotate">
            <circle cx="-30" cy="15" r="8" fill="none" stroke="rgba(0, 0, 0, 0.2)" strokeWidth="2" />
            <line x1="-30" y1="7" x2="-30" y2="23" stroke="rgba(0, 0, 0, 0.2)" strokeWidth="2" />
          </g>
          <g className="rotate">
            <circle cx="30" cy="15" r="8" fill="none" stroke="rgba(0, 0, 0, 0.2)" strokeWidth="2" />
            <line x1="30" y1="7" x2="30" y2="23" stroke="rgba(0, 0, 0, 0.2)" strokeWidth="2" />
          </g>
        </g>
      </g>

      {/* Drone Silhouette 2 */}
      <g className="fly" transform="translate(0, 0)" style={{ animationDelay: '-3s' }}>
        <g transform="translate(70%, 55%)">
          {/* Drone body */}
          <rect x="-12" y="-6" width="24" height="12" fill="rgba(0, 0, 0, 0.2)" />
          {/* Arms */}
          <line x1="-12" y1="0" x2="-24" y2="-12" stroke="rgba(0, 0, 0, 0.2)" strokeWidth="2" />
          <line x1="12" y1="0" x2="24" y2="-12" stroke="rgba(0, 0, 0, 0.2)" strokeWidth="2" />
          <line x1="-12" y1="0" x2="-24" y2="12" stroke="rgba(0, 0, 0, 0.2)" strokeWidth="2" />
          <line x1="12" y1="0" x2="24" y2="12" stroke="rgba(0, 0, 0, 0.2)" strokeWidth="2" />
          {/* Propellers */}
          <g className="rotate">
            <circle cx="-24" cy="-12" r="6" fill="none" stroke="rgba(0, 0, 0, 0.15)" strokeWidth="2" />
          </g>
          <g className="rotate">
            <circle cx="24" cy="-12" r="6" fill="none" stroke="rgba(0, 0, 0, 0.15)" strokeWidth="2" />
          </g>
          <g className="rotate">
            <circle cx="-24" cy="12" r="6" fill="none" stroke="rgba(0, 0, 0, 0.15)" strokeWidth="2" />
          </g>
          <g className="rotate">
            <circle cx="24" cy="12" r="6" fill="none" stroke="rgba(0, 0, 0, 0.15)" strokeWidth="2" />
          </g>
        </g>
      </g>

      {/* Geometric Aviation Elements */}
      <g stroke="rgba(0, 0, 0, 0.15)" strokeWidth="2" fill="none">
        <polygon points="85%,15% 90%,20% 85%,25% 80%,20%" />
        <polygon points="10%,75% 15%,80% 10%,85% 5%,80%" />
        <rect x="45%" y="10%" width="20" height="20" transform="rotate(45 50% 20%)" />
      </g>
    </svg>
  );
}