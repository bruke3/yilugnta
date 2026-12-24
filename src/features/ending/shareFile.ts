/** Opens the phone's share menu, or saves the file where sharing files is not supported. */
export async function shareFile(file: File): Promise<'shared' | 'cancelled' | 'saved'> {
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] })
      return 'shared'
    } catch (error) {
      // Closing the menu is a choice, not a problem. After any other error, save the file instead.
      if (error instanceof DOMException && error.name === 'AbortError') return 'cancelled'
    }
  }
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = file.name
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(link.href), 60_000) // Slow phones may still be reading it.
  return 'saved'
}
