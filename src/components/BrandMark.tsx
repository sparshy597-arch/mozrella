interface BrandMarkProps {
  size?: number;
  className?: string;
}

/**
 * Vector wave mark matching the settled silhouette of the startup's logo animation.
 */
export function BrandMark({ size = 28, className = '' }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.72)}
      viewBox="0 0 120 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M14 57C6 57 3 47 7 39C11 31 21 29 28 35C33 39 36 37 38 28C41 13 48 6 58 6C69 6 75 15 73 29C71 42 74 49 79 49C84 49 87 40 90 31C94 19 104 16 112 24C119 31 118 46 111 55C104 64 93 64 87 57C83 52 80 54 78 62C75 74 66 80 56 80C45 80 39 71 40 58C41 47 38 43 34 46C29 50 22 57 14 57Z"
        fill="currentColor"
      />
    </svg>
  );
}
