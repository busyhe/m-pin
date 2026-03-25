'use client'

import { useState } from 'react'
import { Share2, Check, Link2 } from 'lucide-react'
import { Button } from '@workspace/ui/components/button'
import { themeList, type ShareTheme } from './share-themes'

interface ShareButtonProps {
  tripId?: string
  shareAll?: boolean
}

export function ShareButton({ tripId, shareAll }: ShareButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [selectedTheme, setSelectedTheme] = useState<ShareTheme>('minimal')

  const buildShareUrl = () => {
    const base = typeof window !== 'undefined' ? window.location.origin : ''
    if (shareAll) return `${base}/share/all?theme=${selectedTheme}`
    return `${base}/share/${tripId}?theme=${selectedTheme}`
  }

  const handleCopy = async () => {
    const url = buildShareUrl()
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative">
      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsOpen(!isOpen)}>
        <Share2 className="size-4" />
      </Button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />

          {/* Popover */}
          <div className="absolute right-0 top-10 z-50 w-64 rounded-xl border bg-popover p-4 shadow-lg">
            <h4 className="text-sm font-semibold mb-3">选择分享主题</h4>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {themeList.map((theme) => (
                <button
                  key={theme.name}
                  onClick={() => setSelectedTheme(theme.name as ShareTheme)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${
                    selectedTheme === theme.name
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border hover:bg-muted'
                  }`}
                >
                  {theme.label}
                </button>
              ))}
            </div>
            <Button onClick={handleCopy} className="w-full" size="sm">
              {copied ? (
                <>
                  <Check className="size-4 mr-2" /> 已复制
                </>
              ) : (
                <>
                  <Link2 className="size-4 mr-2" /> 复制链接
                </>
              )}
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
