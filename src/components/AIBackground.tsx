export default function AIBackground() {
  return (
    <svg
      className="svg-background"
      xmlns="http://www.w3.org/2000/svg"
    >

      {/* Neural Network Nodes */}
      <g className="pulse-default">
        <circle cx="10%" cy="20%" r="8" fill="rgba(0, 0, 0, 0.2)" />
        <circle cx="30%" cy="15%" r="6" fill="rgba(0, 0, 0, 0.2)" />
        <circle cx="50%" cy="25%" r="10" fill="rgba(0, 0, 0, 0.2)" />
        <circle cx="70%" cy="18%" r="7" fill="rgba(0, 0, 0, 0.2)" />
        <circle cx="90%" cy="22%" r="9" fill="rgba(0, 0, 0, 0.2)" />
      </g>

      {/* Connection Lines */}
      <g stroke="rgba(0, 0, 0, 0.15)" strokeWidth="2" fill="none">
        <line x1="10%" y1="20%" x2="30%" y2="15%" />
        <line x1="30%" y1="15%" x2="50%" y2="25%" />
        <line x1="50%" y1="25%" x2="70%" y2="18%" />
        <line x1="70%" y1="18%" x2="90%" y2="22%" />
        <line x1="10%" y1="20%" x2="50%" y2="25%" />
        <line x1="30%" y1="15%" x2="70%" y2="18%" />
      </g>

      {/* Circuit Pattern Elements */}
      <g className="float-default" stroke="rgba(0, 0, 0, 0.2)" strokeWidth="3" fill="none">
        <rect x="15%" y="60%" width="60" height="60" />
        <rect x="40%" y="70%" width="40" height="40" />
        <rect x="65%" y="65%" width="50" height="50" />
        <line x1="15%" y1="90%" x2="40%" y2="90%" />
        <line x1="52%" y1="90%" x2="65%" y2="85%" />
      </g>

      {/* Brain-like Structure */}
      <g className="pulse-default" stroke="rgba(0, 0, 0, 0.15)" strokeWidth="2" fill="none">
        <path d="M 80% 50% Q 85% 45%, 90% 50% T 95% 55%" />
        <path d="M 80% 55% Q 85% 60%, 90% 55% T 95% 50%" />
        <path d="M 5% 45% Q 10% 40%, 15% 45% T 20% 50%" />
        <path d="M 5% 50% Q 10% 55%, 15% 50% T 20% 45%" />
      </g>

      {/* Additional Neural Nodes */}
      <g className="pulse-default">
        <circle cx="20%" cy="80%" r="5" fill="rgba(0, 0, 0, 0.2)" />
        <circle cx="45%" cy="85%" r="6" fill="rgba(0, 0, 0, 0.2)" />
        <circle cx="75%" cy="78%" r="7" fill="rgba(0, 0, 0, 0.2)" />
      </g>
    </svg>
  );
}