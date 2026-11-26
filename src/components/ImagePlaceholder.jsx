import { Image as ImageIcon } from 'lucide-react';

// 👉 To swap in a real image: drop the file into /public/images and pass src="/images/your-file.jpg".
export default function ImagePlaceholder({ label = 'Image', size = '1200 x 800', src, className = '', round = false }) {
  if (src) return <img src={src} alt={label} className={`object-cover ${round ? 'rounded-full' : 'rounded-2xl'} ${className}`} />;
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={`flex flex-col items-center justify-center gap-2 border border-dashed border-white/25 bg-white/[0.04] text-center text-white/55 ${round ? 'rounded-full' : 'rounded-2xl'} ${className}`}
    >
      <ImageIcon className="h-6 w-6" aria-hidden />
      <span className="px-3 text-xs font-medium">{label}</span>
      <span className="text-[11px] text-white/35">{size}</span>
    </div>
  );
}
