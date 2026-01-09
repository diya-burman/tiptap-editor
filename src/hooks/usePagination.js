import { useState, useEffect, useCallback } from 'react'
import { calculatePageBreaks, getTotalPages } from '../utils/pageCalculations'

export const usePagination = (editor) => {
  const [pageBreaks, setPageBreaks] = useState([])
  const [totalPages, setTotalPages] = useState(1)

  const updatePageBreaks = useCallback(() => {
    if (!editor) return

    const editorElement = document.querySelector('.ProseMirror')
    if (!editorElement) return

    // Small delay to ensure DOM is fully rendered
    setTimeout(() => {
      const breaks = calculatePageBreaks(editorElement)
      setPageBreaks(breaks)
      setTotalPages(getTotalPages(breaks))
    }, 50)
  }, [editor])

  useEffect(() => {
    if (!editor) return

    // Initial calculation
    updatePageBreaks()

    // Update on content change
    const updateHandler = () => {
      updatePageBreaks()
    }

    editor.on('update', updateHandler)
    
    // Update on window resize
    window.addEventListener('resize', updatePageBreaks)

    return () => {
      editor.off('update', updateHandler)
      window.removeEventListener('resize', updatePageBreaks)
    }
  }, [editor, updatePageBreaks])

  return { pageBreaks, totalPages, updatePageBreaks }
}