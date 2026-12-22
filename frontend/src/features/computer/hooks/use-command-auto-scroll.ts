import { useLayoutEffect, useRef } from 'react'

export function useCommandAutoScroll(itemCount: number) {
  const containerRef = useRef<HTMLDivElement>(null)
  const previousCount = useRef(0)

  useLayoutEffect(() => {
    const element = containerRef.current

    if (!element || itemCount === 0) {
      previousCount.current = itemCount
      return
    }

    const distanceFromBottom =
      element.scrollHeight - element.scrollTop - element.clientHeight

    const firstLoad = previousCount.current === 0
    const hasNewItems = itemCount > previousCount.current
    const nearBottom = distanceFromBottom < 180

    if (firstLoad || (hasNewItems && nearBottom)) {
      element.scrollTo({
        top: element.scrollHeight,
        behavior: firstLoad ? 'instant' : 'smooth',
      })
    }

    previousCount.current = itemCount
  }, [itemCount])

  return containerRef
}