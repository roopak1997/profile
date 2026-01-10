export default function IoTBackground() {
  return (
    <svg
      className="svg-background"
      xmlns="http://www.w3.org/2000/svg"
    >

      {/* Circuit Board Traces */}
      <g className="slide" stroke="rgba(0, 0, 0, 0.2)" strokeWidth="3" fill="none">
        <path d="M 10% 20% L 30% 20% L 30% 40% L 50% 40%" />
        <path d="M 50% 40% L 70% 40% L 70% 60%" />
        <path d="M 20% 60% L 40% 60% L 40% 80%" />
        <path d="M 60% 20% L 80% 20% L 80% 35%" />
      </g>

      {/* Microcontroller Chips */}
      <g fill="rgba(0, 0, 0, 0.25)" stroke="rgba(0, 0, 0, 0.3)" strokeWidth="2">
        <rect x="25%" y="35%" width="50" height="50" />
        <rect x="65%" y="55%" width="40" height="40" />
        <rect x="15%" y="70%" width="35" height="35" />
      </g>

      {/* Chip Pins */}
      <g stroke="rgba(0, 0, 0, 0.3)" strokeWidth="2">
        {/* Left chip pins */}
        <line x1="25%" y1="38%" x2="22%" y2="38%" />
        <line x1="25%" y1="42%" x2="22%" y2="42%" />
        <line x1="25%" y1="46%" x2="22%" y2="46%" />
        <line x1="25%" y1="50%" x2="22%" y2="50%" />
        {/* Right chip pins */}
        <line x1="calc(25% + 50px)" y1="38%" x2="calc(25% + 53px)" y2="38%" />
        <line x1="calc(25% + 50px)" y1="42%" x2="calc(25% + 53px)" y2="42%" />
        <line x1="calc(25% + 50px)" y1="46%" x2="calc(25% + 53px)" y2="46%" />
        <line x1="calc(25% + 50px)" y1="50%" x2="calc(25% + 53px)" y2="50%" />
      </g>

      {/* LED Indicators */}
      <g className="blink">
        <circle cx="30%" cy="25%" r="5" fill="rgba(0, 0, 0, 0.3)" />
        <circle cx="50%" cy="45%" r="5" fill="rgba(0, 0, 0, 0.3)" />
        <circle cx="70%" cy="65%" r="5" fill="rgba(0, 0, 0, 0.3)" />
        <circle cx="20%" cy="75%" r="5" fill="rgba(0, 0, 0, 0.3)" />
      </g>

      {/* Sensors */}
      <g className="pulse-grow">
        <rect x="75%" y="15%" width="30" height="30" fill="none" stroke="rgba(0, 0, 0, 0.25)" strokeWidth="3" />
        <circle cx="calc(75% + 15px)" cy="calc(15% + 15px)" r="8" fill="rgba(0, 0, 0, 0.2)" />
      </g>

      {/* Resistors */}
      <g stroke="rgba(0, 0, 0, 0.25)" strokeWidth="4" fill="none">
        <rect x="35%" y="15%" width="25" height="8" />
        <rect x="55%" y="75%" width="25" height="8" />
      </g>

      {/* Capacitors */}
      <g stroke="rgba(0, 0, 0, 0.25)" strokeWidth="3">
        <line x1="12%" y1="30%" x2="12%" y2="40%" />
        <line x1="15%" y1="30%" x2="15%" y2="40%" />
        <line x1="82%" y1="45%" x2="82%" y2="55%" />
        <line x1="85%" y1="45%" x2="85%" y2="55%" />
      </g>

      {/* Connection Nodes */}
      <g fill="rgba(0, 0, 0, 0.3)">
        <circle cx="30%" cy="20%" r="4" />
        <circle cx="50%" cy="40%" r="4" />
        <circle cx="70%" cy="40%" r="4" />
        <circle cx="40%" cy="60%" r="4" />
        <circle cx="70%" cy="60%" r="4" />
        <circle cx="80%" cy="35%" r="4" />
      </g>

      {/* PCB Mounting Holes */}
      <g fill="none" stroke="rgba(0, 0, 0, 0.2)" strokeWidth="3">
        <circle cx="8%" cy="10%" r="6" />
        <circle cx="92%" cy="10%" r="6" />
        <circle cx="8%" cy="90%" r="6" />
        <circle cx="92%" cy="90%" r="6" />
      </g>

      {/* Data Flow Lines */}
      <g className="slide" stroke="rgba(0, 0, 0, 0.15)" strokeWidth="2" fill="none" strokeDasharray="5,5">
        <path d="M 10% 50% Q 30% 45%, 50% 50%" />
        <path d="M 50% 50% Q 70% 55%, 90% 50%" />
      </g>
    </svg>
  );
}