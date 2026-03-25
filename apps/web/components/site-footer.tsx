import { siteConfig } from '@/config/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-border/50">
      <div className="container-wrapper">
        <div className="container py-4">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Built by{' '}
              <a
                href={siteConfig.links.homepage}
                target="_blank"
                rel="noreferrer"
                className="font-medium hover:text-foreground transition-colors"
              >
                busyhe
              </a>
            </span>
            <span>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                className="font-medium hover:text-foreground transition-colors"
              >
                Source
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
