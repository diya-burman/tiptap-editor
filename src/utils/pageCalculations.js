// US Letter dimensions
export const PAGE_CONFIG = {
  width: 8.5, // inches
  height: 11, // inches
  marginTop: 1, // inches
  marginBottom: 1, // inches
  marginLeft: 1, // inches
  marginRight: 1, // inches
  dpi: 96, // standard screen DPI
}

// Calculate usable content height (excluding header/footer space)
export const getContentHeight = () => {
  const totalHeight = PAGE_CONFIG.height * PAGE_CONFIG.dpi
  const marginHeight = (PAGE_CONFIG.marginTop + PAGE_CONFIG.marginBottom) * PAGE_CONFIG.dpi
  // Reserve additional space for header and footer
  const headerFooterSpace = 60 // pixels
  return totalHeight - marginHeight - headerFooterSpace
}

// Calculate page breaks based on content
export const calculatePageBreaks = (editorElement) => {
  if (!editorElement) return []

  const contentHeight = getContentHeight()
  const pageBreaks = []
  let currentPageHeight = 0
  let currentPage = 1

  // Get all top-level block elements
  const blocks = Array.from(editorElement.children).filter(
    child => !child.classList.contains('page-break')
  )

  blocks.forEach((block, index) => {
    const blockHeight = block.offsetHeight
    
    // Check if adding this block would exceed page height
    if (currentPageHeight + blockHeight > contentHeight && currentPageHeight > 0) {
      // Insert page break before this block
      pageBreaks.push({
        afterIndex: index - 1,
        pageNumber: currentPage,
        position: currentPageHeight,
      })
      currentPage++
      currentPageHeight = blockHeight
    } else {
      currentPageHeight += blockHeight
    }
  })

  return pageBreaks
}

// Get total page count
export const getTotalPages = (pageBreaks) => {
  return pageBreaks.length + 1
}

// Convert pixels to inches
export const pxToInches = (pixels) => {
  return pixels / PAGE_CONFIG.dpi
}

// Convert inches to pixels
export const inchesToPx = (inches) => {
  return inches * PAGE_CONFIG.dpi
}