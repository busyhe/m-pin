'use client'

import Link from 'next/link'
import { siteConfig } from '@/config/site'
import { Logo } from '@/components/logo'

const navItems = [
  { href: '/share/all', label: '全部旅途' },
  { href: `/wrapped/${new Date().getFullYear()}`, label: '年度报告' },
]

export function MainNav() {
  return (
    <div className="mr-4 flex items-center">
      <Link href="/" className="mr-4 flex items-center gap-2 lg:mr-6">
        <Logo className="size-6 rounded-sm" />
        <span className="hidden font-bold lg:inline-block">{siteConfig.name}</span>
      </Link>
      <nav className="hidden md:flex items-center gap-4 text-sm">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
