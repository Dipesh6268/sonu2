'use client'

import { forwardRef, VideoHTMLAttributes } from 'react'

interface Props extends VideoHTMLAttributes<HTMLVideoElement> {
  src: string
}

/**
 * Hardened video element that blocks every known auto-download path:
 *  - controlsList="nodownload noplaybackrate" — removes download from native menu
 *  - disablePictureInPicture — prevents PiP-based saves
 *  - disableRemotePlayback — prevents Chromecast/AirPlay downloads
 *  - onContextMenu={preventDefault} — blocks right-click "Save video as..."
 *  - onDragStart={preventDefault} — blocks drag-to-desktop save
 *  - Ctrl+S keyboard intercept (when focused)
 *
 * Combined with HTTP Content-Disposition: inline header from next.config.ts.
 */
const SafeVideo = forwardRef<HTMLVideoElement, Props>(({ src, children, ...rest }, ref) => {
  return (
    <video
      ref={ref}
      src={src}
      controlsList="nodownload noplaybackrate noremoteplayback"
      disablePictureInPicture
      disableRemotePlayback
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        // Block Ctrl+S / Cmd+S from saving the video
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
          e.preventDefault()
        }
      }}
      {...rest}
    >
      {children}
    </video>
  )
})

SafeVideo.displayName = 'SafeVideo'
export default SafeVideo
