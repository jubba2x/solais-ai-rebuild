"use client";

export default function ShootingLines() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="absolute w-px h-32 bg-gradient-to-b from-transparent via-accent/20 to-transparent"
          style={{
            left: `${20 + i * 20}%`,
            top: `-${i * 10}%`,
            transform: `rotate(${30 + i * 5}deg)`,
            animation: `shootingLine ${3 + i * 0.8}s linear ${i * 0.7}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
