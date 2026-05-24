interface GeometricPatternProps {
  className?: string;
  size?: number;
  opacity?: number;
  color?: string;
}

export function GeometricPattern({
  className = '',
  size = 600,
  opacity = 0.04,
  color = '#c9a84c',
}: GeometricPatternProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 600 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`absolute pointer-events-none ${className}`}
      style={{ opacity }}
    >
      <g stroke={color} strokeWidth="1.5" fill="none">
        {/* Outer circle */}
        <circle cx="300" cy="300" r="280" />
        <circle cx="300" cy="300" r="240" />
        
        {/* 8-pointed star */}
        <path d="M300 20 L340 220 L560 220 L380 340 L440 540 L300 400 L160 540 L220 340 L40 220 L260 220 Z" />
        
        {/* Inner hexagon */}
        <path d="M300 120 L355 152 L355 232 L300 265 L245 232 L245 152 Z" />
        
        {/* Crossing lines */}
        <line x1="300" y1="20" x2="300" y2="580" />
        <line x1="20" y1="300" x2="580" y2="300" />
        <line x1="80" y1="80" x2="520" y2="520" />
        <line x1="520" y1="80" x2="80" y2="520" />
        
        {/* Inner circle */}
        <circle cx="300" cy="300" r="140" />
        <circle cx="300" cy="300" r="100" />
        <circle cx="300" cy="300" r="60" />
        
        {/* Decorative triangles */}
        <path d="M300 200 L320 250 L280 250 Z" />
        <path d="M300 400 L320 350 L280 350 Z" />
        <path d="M200 300 L250 320 L250 280 Z" />
        <path d="M400 300 L350 320 L350 280 Z" />
        
        {/* Square rotations */}
        <rect x="250" y="250" width="100" height="100" transform="rotate(45 300 300)" />
        <rect x="270" y="270" width="60" height="60" transform="rotate(45 300 300)" />
        
        {/* Corner ornaments */}
        <path d="M100 100 Q150 100 150 150" />
        <path d="M500 100 Q450 100 450 150" />
        <path d="M100 500 Q150 500 150 450" />
        <path d="M500 500 Q450 500 450 450" />
      </g>
    </svg>
  );
}
