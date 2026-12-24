'use client'

import { useRef, useLayoutEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import cn from 'clsx'
import { ErrorBoundary } from '@/components/ErrorBoundary'

interface NavigationWrapperProps {
  children: React.ReactNode
}

export function NavigationWrapper({ children }: NavigationWrapperProps) {
  const hasNavigated = useRef(false)
  const [skipAnims, setSkipAnims] = useState(false)
  const pathname = usePathname()
  
  useLayoutEffect(() => {
    if (hasNavigated.current) {
      setSkipAnims(true)
    }
    hasNavigated.current = true
  }, [pathname])

  return (
    <div
      className={cn(
        'pt-8 mobile:pt-4 mobile:px-8 sm:px-12 md:px-16',
        skipAnims && 'skip-animations'
      )}
    >
      <div className='w-full max-w-xl'>
        {/* Keyed by path so an error clears on navigation */}
        <ErrorBoundary key={pathname}>{children}</ErrorBoundary>
      </div>
    </div>
  )
}
