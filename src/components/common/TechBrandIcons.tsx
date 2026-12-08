import React from "react";

interface BrandIconProps {
  size?: number;
  className?: string;
}

export interface TechBrandMeta {
  color: string;
  glow: string;
  Icon: React.FC<BrandIconProps>;
}

export const Html5BrandIcon: React.FC<BrandIconProps> = ({ size = 28, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path fill="#E34F26" d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0z" />
    <path fill="#EF652A" d="M12 1.763v20.4l6.97-1.933L20.576 1.763H12z" />
    <path
      fill="#FFFFFF"
      d="M12 9.486H8.562l-.24-2.707H12V4.136H5.437l.063.702.643 7.213H12V9.486zm0 6.86l-.011.003-2.944-.795-.188-2.11H6.205l.33 4.155 5.453 1.514.012-.003V16.346zm-.012-6.86v2.643h3.24l-.306 3.416-2.934.792v2.747l5.457-1.512.04-.45.626-7.015.065-.717H12zm0-5.35v2.643h6.33l.053-.59.12-1.337.063-.716H12z"
    />
  </svg>
);

export const Css3BrandIcon: React.FC<BrandIconProps> = ({ size = 28, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path fill="#1572B6" d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0z" />
    <path fill="#33A9DC" d="M12 1.763v20.4l6.97-1.933L20.576 1.763H12z" />
    <path
      fill="#FFFFFF"
      d="M12 9.486H6.135l.24 2.643H12V9.486zm0-5.35H5.437l.24 2.643H12V4.136zm0 12.21l-.012.003-2.944-.795-.188-2.11H6.205l.33 4.155 5.453 1.514.012-.003v-2.764zM15.493 12.13l-.316 3.425-3.177.857v2.752l5.838-1.618.043-.481.667-7.475.07-.771.48-5.683H12v2.643h3.882l-.25 2.707H12v2.644h3.493z"
    />
  </svg>
);

export const JavaScriptBrandIcon: React.FC<BrandIconProps> = ({ size = 28, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <rect width="24" height="24" rx="4" fill="#F7DF1E" />
    <path
      fill="#18181B"
      d="M6.494 19.633l1.825-1.104c.352.624.672 1.152 1.441 1.152.736 0 1.2-.288 1.2-1.408v-7.618h2.24v7.65c0 2.32-1.36 3.377-3.345 3.377-1.792 0-2.833-.928-3.36-2.05zm7.922-.24l1.825-1.057c.48.784 1.104 1.36 2.208 1.36.929 0 1.52-.464 1.52-1.104 0-.768-.607-1.04-1.632-1.488l-.56-.24c-1.617-.689-2.689-1.553-2.689-3.377 0-1.68 1.28-2.961 3.281-2.961 1.425 0 2.449.496 3.185 1.792l-1.744 1.12c-.384-.688-.8-.96-1.441-.96-.656 0-1.072.416-1.072.96 0 .672.416.944 1.376 1.36l.56.24c1.905.817 2.977 1.649 2.977 3.522 0 2.016-1.584 3.12-3.713 3.12-2.08 0-3.425-.992-4.085-2.287z"
    />
  </svg>
);

export const BootstrapBrandIcon: React.FC<BrandIconProps> = ({ size = 28, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path
      fill="#7952B3"
      d="M2.65 4.71C2.61 3.22 3.77 2 5.21 2h13.58c1.44 0 2.6 1.22 2.56 2.71-.04 1.43.01 3.28.48 4.79.47 1.52 1.26 2.48 2.55 2.6v1.8c-1.29.12-2.08 1.08-2.55 2.6-.47 1.51-.52 3.36-.48 4.79.04 1.49-1.12 2.71-2.56 2.71H5.21c-1.44 0-2.6-1.22-2.56-2.71.04-1.43-.01-3.28-.48-4.79C1.7 14.98.91 14.02-.38 13.9v-1.8c1.29-.12 2.08-1.08 2.55-2.6.47-1.51.52-3.36.48-4.79z"
      transform="matrix(0.92 0 0 0.92 0.96 0.96)"
    />
    <path
      fill="#FFFFFF"
      d="M8.85 17.6V6.4h4.45c1.72 0 2.91.9 2.91 2.49 0 1.07-.64 1.94-1.69 2.33v.06c1.38.28 2.24 1.32 2.24 2.7 0 1.88-1.43 3.02-3.47 3.02H8.85zm1.96-6.51h2.1c.95 0 1.51-.47 1.51-1.31 0-.82-.56-1.26-1.51-1.26h-2.1v2.57zm0 4.86h2.3c1.09 0 1.71-.52 1.71-1.46 0-.95-.62-1.47-1.71-1.47h-2.3v2.93z"
    />
  </svg>
);

export const WordPressBrandIcon: React.FC<BrandIconProps> = ({ size = 28, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path
      fill="#21759B"
      d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zM1.56 12c0-1.505.324-2.933.903-4.221l4.982 13.651C3.964 19.742 1.56 16.154 1.56 12zM12 22.44c-1.023 0-2.01-.148-2.944-.422l3.128-9.089 3.205 8.782c.022.052.049.099.078.143-1.08.381-2.248.586-3.467.586zm1.438-15.329c.628-.033 1.195-.099 1.195-.099.563-.066.497-.893-.066-.86 0 0-1.692.133-2.785.133-1.026 0-2.752-.133-2.752-.133-.563-.033-.629.827-.066.86 0 0 .533.066 1.096.099l1.629 4.462-2.29 6.868-3.806-11.33c.629-.033 1.195-.099 1.195-.099.563-.066.497-.893-.066-.86 0 0-1.692.133-2.785.133-.196 0-.427-.005-.671-.013C4.889 3.553 8.198 1.56 12 1.56c2.716 0 5.188 1.038 7.043 2.739-.045-.003-.089-.009-.135-.009-1.026 0-1.754.893-1.754 1.853 0 .86.497 1.588 1.026 2.448.397.695.86 1.588.86 2.878 0 .893-.343 1.929-.794 3.374l-1.041 3.479-3.767-11.211zm5.792 13.732l3.186-9.211c.595-1.488.794-2.679.794-3.738 0-.384-.025-.74-.07-1.073.81 1.491 1.27 3.199 1.27 5.016 0 4.084-2.349 7.619-5.771 9.335-.023-.043-.048-.083-.068-.127l.659-.202z"
    />
  </svg>
);

export const ElementorBrandIcon: React.FC<BrandIconProps> = ({ size = 28, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <circle cx="12" cy="12" r="12" fill="#92003B" />
    <path
      fill="#FFFFFF"
      d="M7 6.5h2.2v11H7zm4.3 0H17v2.1h-5.7zm0 4.45H17v2.1h-5.7zm0 4.45H17v2.1h-5.7z"
    />
  </svg>
);

export const ShopifyBrandIcon: React.FC<BrandIconProps> = ({ size = 28, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path
      fill="#95BF47"
      d="M20.38 4.86a.46.46 0 0 0-.42-.39c-.18-.01-3.68-.28-3.68-.28s-2.44-2.42-2.71-2.69c-.27-.27-.79-.19-.99-.13-.03.01-.53.16-1.36.42C10.42.63 9.21 0 7.77 0c-.13 0-.26.01-.39.02C6.96-.14 6.42 0 5.95.44 4.89 1.44 4.1 3.45 3.74 5.01L1.33 5.76c-.72.22-.74.25-.84.93C.42 7.21 0 20.99 0 20.99L15.16 24l6.84-1.48S20.41 5.04 20.38 4.86z"
    />
    <path
      fill="#5E8E3E"
      d="M19.96 4.47c-.18-.01-3.68-.28-3.68-.28s-2.44-2.42-2.71-2.69c-.1-.1-.23-.15-.36-.17v22.67L22 22.52s-1.59-17.48-1.62-17.66a.46.46 0 0 0-.42-.39z"
    />
    <path
      fill="#FFFFFF"
      d="M11.67 8.48l-.84 2.51s-.74-.39-1.65-.39c-1.33 0-1.4.84-1.4 1.05 0 1.15 3 1.59 3 4.29 0 2.12-1.34 3.49-3.16 3.49-2.18 0-3.29-1.36-3.29-1.36l.58-1.93s1.14.98 2.11.98c.63 0 .89-.5.89-.86 0-1.5-2.46-1.57-2.46-4.04 0-2.08 1.49-4.09 4.5-4.09 1.16 0 1.72.35 1.72.35z"
    />
  </svg>
);

export const PythonBrandIcon: React.FC<BrandIconProps> = ({ size = 28, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path
      fill="#3776AB"
      d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.402 3.35-3.402h5.766s3.24.052 3.24-3.131V3.184S18.28 0 11.914 0zM8.708 1.85a1.045 1.045 0 1 1 0 2.09 1.045 1.045 0 0 1 0-2.09z"
    />
    <path
      fill="#FFD43B"
      d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.402-3.35 3.402H9.451s-3.24-.052-3.24 3.131v5.345S5.72 24 12.086 24zm3.206-1.85a1.045 1.045 0 1 1 0-2.09 1.045 1.045 0 0 1 0 2.09z"
    />
  </svg>
);

export const PhpBrandIcon: React.FC<BrandIconProps> = ({ size = 28, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <ellipse cx="12" cy="12" rx="12" ry="7.2" fill="#777BB4" />
    <path
      fill="#FFFFFF"
      d="M5.15 15.2l.95-4.9h2.25c1.1 0 1.75.6 1.55 1.65-.2 1.05-.95 1.7-2.05 1.7H6.7l-.3 1.55H5.15zm1.78-2.45h.85c.5 0 .82-.28.92-.78.1-.48-.12-.72-.62-.72h-.85l-.3 1.5zm3.15 2.45l1.28-6.6h1.22l-.33 1.7h.9c1.05 0 1.6.55 1.4 1.58l-.65 3.32h-1.22l.6-3.08c.1-.48-.08-.7-.52-.7h-.72l-.74 3.78h-1.22zm4.85 0l.95-4.9h2.25c1.1 0 1.75.6 1.55 1.65-.2 1.05-.95 1.7-2.05 1.7h-1.15l-.3 1.55h-1.25zm1.78-2.45h.85c.5 0 .82-.28.92-.78.1-.48-.12-.72-.62-.72h-.85l-.3 1.5z"
    />
  </svg>
);

export const LaravelBrandIcon: React.FC<BrandIconProps> = ({ size = 28, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path
      fill="#FF2D20"
      d="M23.642 5.43a.364.364 0 0 1 .014.1v5.149c0 .135-.073.26-.189.326l-4.323 2.49v4.934a.378.378 0 0 1-.188.326L9.93 23.949a.316.316 0 0 1-.066.027c-.008.002-.016.008-.024.01a.348.348 0 0 1-.192 0c-.011-.002-.02-.008-.03-.012-.02-.008-.042-.014-.062-.025L.533 18.755a.376.376 0 0 1-.189-.326V2.974c0-.033.005-.066.014-.098.003-.012.01-.02.014-.032a.369.369 0 0 1 .023-.058c.004-.013.015-.022.023-.033l.033-.045c.012-.01.025-.018.037-.027.014-.012.027-.024.041-.034L5.049.051a.375.375 0 0 1 .377 0l4.51 2.596a.37.37 0 0 1 .189.326v9.393l3.76-2.164V5.53c0-.034.005-.067.014-.1.003-.01.01-.02.014-.031.006-.02.013-.04.023-.059.007-.012.016-.021.024-.032.01-.015.02-.03.033-.044.012-.01.025-.02.037-.029.014-.011.026-.023.041-.032l4.511-2.598a.375.375 0 0 1 .377 0l4.511 2.598c.015.009.027.02.04.032.013.01.026.019.038.03.012.014.022.028.033.043.008.011.018.02.023.032.01.019.018.039.024.059.004.01.01.021.014.031zM22.904 10.46V6.18l-1.576.908-2.184 1.258v4.281l3.76-2.167zm-4.512 7.752v-4.29l-2.15 1.227-6.117 3.49v4.342l8.267-4.769zM1.097 3.627v14.585l8.267 4.769v-4.342L5.04 16.161l-.003-.002a.368.368 0 0 1-.042-.029c-.008-.006-.014-.014-.021-.021-.01-.01-.021-.02-.03-.031-.009-.01-.014-.022-.02-.033-.007-.013-.016-.025-.021-.039-.005-.012-.008-.026-.011-.038a.34.34 0 0 1-.008-.041.298.298 0 0 1-.002-.042V6.439L2.671 5.188 1.097 3.627zM5.237.807L1.477 2.974l3.76 2.165 3.76-2.165L5.237.807zm.377 14.432l3.76-2.164V3.627L7.801 4.534 5.614 5.792v9.447zm13.15-11.833l-3.76 2.165 3.76 2.165 3.76-2.165-3.76-2.165zm-.376 4.98l-2.184-1.258-1.576-.908v4.28l2.184 1.259 1.576.908v-4.28zm-8.636 9.6l5.505-3.141 2.752-1.571-3.751-2.16-4.513 2.599-3.753 2.161 3.76 2.112z"
    />
  </svg>
);

export const AiCodingToolsBrandIcon: React.FC<BrandIconProps> = ({ size = 28, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <rect width="24" height="24" rx="6" fill="#F28B42" fillOpacity="0.16" stroke="#F28B42" strokeWidth="1.4" />
    <path
      fill="none"
      stroke="#F28B42"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.5 9L5.5 12l3 3M15.5 9l3 3-3 3M13 7.5l-2 9"
    />
    <path
      fill="#D6AE78"
      d="M19.2 3.2l.45 1.35 1.35.45-1.35.45-.45 1.35-.45-1.35-1.35-.45 1.35-.45z"
    />
  </svg>
);

export const CursorBrandIcon: React.FC<BrandIconProps> = ({ size = 28, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path fill="#14B8A6" d="M12 1L2.5 6.5v11L12 23l9.5-5.5v-11L12 1z" />
    <path fill="#0D9488" d="M12 1v11l9.5-5.5L12 1z" />
    <path fill="#2DD4BF" d="M2.5 6.5L12 12v11l-9.5-5.5v-11z" />
    <path fill="#FFFFFF" d="M12 5.4l5.8 3.35L12 19.2V12L6.2 8.75 12 5.4z" />
  </svg>
);

export const AntigravityBrandIcon: React.FC<BrandIconProps> = ({ size = 28, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <defs>
      <linearGradient id="agy-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="50%" stopColor="#34A853" />
        <stop offset="100%" stopColor="#FBBC05" />
      </linearGradient>
    </defs>
    <circle cx="12" cy="12" r="11" fill="url(#agy-grad)" fillOpacity="0.16" stroke="url(#agy-grad)" strokeWidth="1.5" />
    <path
      fill="url(#agy-grad)"
      d="M12 4.5L5.8 18.5h2.6l1.45-3.4h4.3l1.45 3.4h2.6L12 4.5zm-1.15 8.3L12 9.8l1.15 3h-2.3z"
    />
    <ellipse
      cx="12"
      cy="12"
      rx="9.5"
      ry="3.2"
      fill="none"
      stroke="#4285F4"
      strokeWidth="1.2"
      transform="rotate(-24 12 12)"
    />
  </svg>
);

export const GitBrandIcon: React.FC<BrandIconProps> = ({ size = 28, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path
      fill="#F05032"
      d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.184.391-.321.615-.412V8.81c-.224-.091-.433-.229-.615-.412-.542-.542-.674-1.344-.4-2.005L7.636 3.694.454 10.875c-.605.606-.605 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.426-10.423c.605-.606.605-1.583 0-2.188z"
    />
  </svg>
);

export const GitHubBrandIcon: React.FC<BrandIconProps> = ({ size = 28, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

export const TECH_BRAND_MAP: Record<string, TechBrandMeta> = {
  HTML5: {
    color: "#E34F26",
    glow: "rgba(227, 79, 38, 0.28)",
    Icon: Html5BrandIcon,
  },
  CSS3: {
    color: "#1572B6",
    glow: "rgba(21, 114, 182, 0.28)",
    Icon: Css3BrandIcon,
  },
  JavaScript: {
    color: "#F7DF1E",
    glow: "rgba(247, 223, 30, 0.24)",
    Icon: JavaScriptBrandIcon,
  },
  Bootstrap: {
    color: "#7952B3",
    glow: "rgba(121, 82, 179, 0.28)",
    Icon: BootstrapBrandIcon,
  },
  WordPress: {
    color: "#21759B",
    glow: "rgba(33, 117, 155, 0.28)",
    Icon: WordPressBrandIcon,
  },
  Elementor: {
    color: "#92003B",
    glow: "rgba(146, 0, 59, 0.28)",
    Icon: ElementorBrandIcon,
  },
  Shopify: {
    color: "#95BF47",
    glow: "rgba(149, 191, 71, 0.26)",
    Icon: ShopifyBrandIcon,
  },
  Python: {
    color: "#3776AB",
    glow: "rgba(55, 118, 171, 0.28)",
    Icon: PythonBrandIcon,
  },
  PHP: {
    color: "#777BB4",
    glow: "rgba(119, 123, 180, 0.28)",
    Icon: PhpBrandIcon,
  },
  Laravel: {
    color: "#FF2D20",
    glow: "rgba(255, 45, 32, 0.28)",
    Icon: LaravelBrandIcon,
  },
  "AI Coding Tools": {
    color: "#F28B42",
    glow: "rgba(242, 139, 66, 0.30)",
    Icon: AiCodingToolsBrandIcon,
  },
  Cursor: {
    color: "#14B8A6",
    glow: "rgba(20, 184, 166, 0.28)",
    Icon: CursorBrandIcon,
  },
  "Google Antigravity": {
    color: "#4285F4",
    glow: "rgba(66, 133, 244, 0.28)",
    Icon: AntigravityBrandIcon,
  },
  Git: {
    color: "#F05032",
    glow: "rgba(240, 80, 50, 0.28)",
    Icon: GitBrandIcon,
  },
  GitHub: {
    color: "#8B949E",
    glow: "rgba(139, 148, 158, 0.24)",
    Icon: GitHubBrandIcon,
  },
};

export function getTechBrand(name: string): TechBrandMeta {
  return (
    TECH_BRAND_MAP[name] ?? {
      color: "#F28B42",
      glow: "rgba(242, 139, 66, 0.25)",
      Icon: AiCodingToolsBrandIcon,
    }
  );
}
