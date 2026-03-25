import Link from 'next/link'

import { siteConfig } from '@/config/site'
import { MainNav } from '@/components/header/main-nav'
import { ModeSwitcher } from '@/components/header/mode-switcher'
import { ShareButton } from '@/components/share/share-button'
import { Button } from '@workspace/ui/components/button'
import { Github } from 'lucide-react'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container-wrapper">
        <div className="container flex h-12 items-center gap-2 md:gap-4">
          <MainNav />
          <div className="ml-auto flex items-center gap-1 md:flex-1 md:justify-end">
            <nav className="flex items-center gap-0.5">
              <ShareButton shareAll />
              <Button asChild variant="ghost" size="icon" className="h-8 w-8 px-0">
                <Link href={siteConfig.links.github} target="_blank" rel="noreferrer">
                  <Github className="size-3.5" />
                  <span className="sr-only">GitHub</span>
                </Link>
              </Button>
              <ModeSwitcher />
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}
