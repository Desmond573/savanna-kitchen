import { useEffect } from 'react'

const SITE_NAME = 'Savanna Kitchen'

/**
 * Custom hook that updates the browser tab title whenever the page changes.
 */
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE_NAME}` : SITE_NAME
  }, [title])
}
