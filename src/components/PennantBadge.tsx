import React from "react";

interface PennantBadgeProps {
  label: string;
  icon?: React.ReactNode;
  className?: string;
}

export function PennantBadge({ label, className = "mb-5" }: PennantBadgeProps) {
  return (
    <div className={`mk-pennant ${className}`}>
      <div className="mk-pennant-outline">
        <div className="mk-pennant-face">
          <div className="mk-pennant-icon">
            <span />
          </div>
          <span>{label}</span>
        </div>
      </div>
    </div>
  );
}
