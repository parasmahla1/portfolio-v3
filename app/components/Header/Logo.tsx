import Link from 'next/link'

export const Logo = () => {
  return (
    <Link href="#home" className="group flex items-center gap-3" aria-label="Paras, home">
      <span className="mono-label text-target">P<span className="text-text"> /</span></span>
      <span className="text-lg font-bold tracking-tight">Paras<span className="text-target">.</span></span>
    </Link>
  )
}
