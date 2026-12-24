type Props = {
  size?: number
  className?: string
}

export function WhatsAppIcon({ size = 18, className = "" }: Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24"
         fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.52 3.48A11.87 11.87 0 0012.04 0C5.5 0 .16 5.34.16 11.88c0 2.09.55 4.13 1.6 5.94L0 24l6.33-1.66a11.86 11.86 0 005.7 1.45h.01c6.54 0 11.88-5.34 11.88-11.88 0-3.17-1.24-6.16-3.4-8.43zM12.04 21.6h-.01a9.86 9.86 0 01-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 01-1.51-5.23c0-5.44 4.42-9.86 9.87-9.86 2.63 0 5.11 1.03 6.97 2.89a9.8 9.8 0 012.89 6.98c0 5.45-4.42 9.86-9.84 9.86zm5.56-7.39c-.3-.15-1.79-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.96 1.18-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.61.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.68-1.64-.93-2.24-.24-.59-.49-.51-.68-.52l-.58-.01c-.2 0-.53.07-.8.37-.28.3-1.06 1.03-1.06 2.51 0 1.48 1.08 2.91 1.23 3.11.15.2 2.13 3.25 5.16 4.56.72.31 1.28.5 1.72.63.72.23 1.38.2 1.9.12.58-.09 1.79-.73 2.04-1.44.25-.71.25-1.31.18-1.44-.07-.13-.28-.2-.58-.35z"/>
    </svg>
  )
}

export function InstagramIcon({ size = 18, className = "" }: Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24"
         fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
         className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

export function TikTokIcon({ size = 18, className = "" }: Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24"
         fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
    </svg>
  )
}

export function SocialLinks({ className = "flex items-center gap-3" }: { className?: string }) {
  return (
    <div className={className}>
      <a href="https://wa.me/263773103055" target="_blank" rel="noreferrer"
         aria-label="WhatsApp" className="inline-flex items-center justify-center hover:opacity-80 transition-opacity">
        <WhatsAppIcon />
      </a>
      <a href="https://instagram.com/theodorehouse" target="_blank" rel="noreferrer"
         aria-label="Instagram" className="inline-flex items-center justify-center hover:opacity-80 transition-opacity">
        <InstagramIcon />
      </a>
      <a href="https://tiktok.com/@theodorehouse" target="_blank" rel="noreferrer"
         aria-label="TikTok" className="inline-flex items-center justify-center hover:opacity-80 transition-opacity">
        <TikTokIcon />
      </a>
    </div>
  )
}
