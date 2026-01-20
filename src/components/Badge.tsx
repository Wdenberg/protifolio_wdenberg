import React from 'react';

interface BadgeProps {
  label: string;
}

export const Badge: React.FC<BadgeProps> = ({ label }) => {
  return (
    <span className="px-3 py-1 text-xs font-medium tracking-wide text-neutral-600 bg-neutral-200 border border-neutral-300 dark:text-neutral-300 dark:bg-neutral-800 dark:border-neutral-700 rounded-full hover:border-[#FF0000]/50 hover:text-[#FF0000] dark:hover:text-white transition-colors duration-300">
      {label}
    </span>
  );
};