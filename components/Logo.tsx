import Image from 'next/image';
export default function Logo({ compact = false }: { compact?: boolean }) {
  return <a href="/" className="flex items-center gap-2.5" aria-label="Career Achievers home"><Image src="/ca-logo.svg" alt="Career Achievers logo" width={compact?42:50} height={compact?42:50} priority/><span className={`font-extrabold leading-[.95] tracking-tight ${compact?'text-[15px]':'text-[17px]'}`}>Career<br/><span className="gradient-text">Achievers</span></span></a>;
}
