import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
} from 'react'
import styled from 'styled-components'

const IFrame = styled.iframe`
  max-height: 100%;
`

export interface VideoFrameProps
  extends Omit<ComponentPropsWithoutRef<'iframe'>, 'src' | 'title'> {
  videoUrl: string
  /** When true, rewrites `watch?v=` YouTube URLs to their `embed/` form. Defaults to `true`. */
  normalizeUrl?: boolean
}

const urlNormalizer = (url: string): string => url.replace('watch?v=', 'embed/')

const responsiveRatio = (): number => {
  if (window.innerWidth > 990) return 1.0
  if (window.innerWidth > 522) return 1.2
  if (window.innerWidth > 400) return 1.45
  return 1.85
}

export const VideoFrame = forwardRef<HTMLIFrameElement, VideoFrameProps>(function VideoFrame(
  { className = '', videoUrl, normalizeUrl = true, ...props },
  ref,
) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null)
  const defaultHeight = 495
  const [videoHeight, setVideoHeight] = useState<number>(
    iframeRef.current ? iframeRef.current.offsetWidth * 0.5625 : defaultHeight,
  )

  const handleChangeVideoWidth = useCallback(() => {
    const height = iframeRef.current ? iframeRef.current.offsetWidth * 0.5625 : defaultHeight
    setVideoHeight(Math.floor(height * responsiveRatio()))
  }, [])

  useEffect(() => {
    window.addEventListener('resize', handleChangeVideoWidth)
    const height = iframeRef.current ? iframeRef.current.offsetWidth * 0.5625 : defaultHeight
    setVideoHeight(Math.floor(height * responsiveRatio()))
    return () => {
      window.removeEventListener('resize', handleChangeVideoWidth)
    }
  }, [videoHeight, handleChangeVideoWidth])

  const setRefs = useCallback(
    (node: HTMLIFrameElement | null) => {
      iframeRef.current = node
      if (typeof ref === 'function') ref(node)
      else if (ref) ref.current = node
    },
    [ref],
  )

  return (
    <IFrame
      className={`embed-responsive-item ${className}`.trim()}
      src={normalizeUrl ? urlNormalizer(videoUrl) : videoUrl}
      ref={setRefs}
      title="video"
      width="100%"
      height={`${videoHeight}px`}
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      {...props}
    />
  )
})
