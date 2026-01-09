'use client'

import React from 'react'
import { PAGE_CONFIG, inchesToPx } from '../utils/pageCalculations'

const PrintableDocument = React.forwardRef(({ content, pageBreaks, totalPages }, ref) => {
  const pageWidth = inchesToPx(PAGE_CONFIG.width)
  const pageHeight = inchesToPx(PAGE_CONFIG.height)
  const marginTop = inchesToPx(PAGE_CONFIG.marginTop)
  const marginBottom = inchesToPx(PAGE_CONFIG.marginBottom)
  const marginLeft = inchesToPx(PAGE_CONFIG.marginLeft)
  const marginRight = inchesToPx(PAGE_CONFIG.marginRight)

  // Split content into pages based on page breaks
  const pages = []
  let currentContent = []
  
  if (content) {
    const parser = new DOMParser()
    const doc = parser.parseFromString(content, 'text/html')
    const blocks = Array.from(doc.body.children)
    
    let pageBreakIndices = pageBreaks.map(pb => pb.afterIndex)
    
    blocks.forEach((block, index) => {
      currentContent.push(block.outerHTML)
      
      if (pageBreakIndices.includes(index)) {
        pages.push(currentContent.join(''))
        currentContent = []
      }
    })
    
    // Add remaining content
    if (currentContent.length > 0) {
      pages.push(currentContent.join(''))
    }
  }

  // If no page breaks, use all content as single page
  if (pages.length === 0 && content) {
    pages.push(content)
  }

  return (
    <div ref={ref} className="print-document">
      {pages.map((pageContent, index) => (
        <div
          key={index}
          className="page-container bg-white"
          style={{
            width: `${pageWidth}px`,
            minHeight: `${pageHeight}px`,
            pageBreakAfter: index < pages.length - 1 ? 'always' : 'auto',
            position: 'relative',
          }}
        >
          {/* Header */}
          <div
            style={{
              paddingTop: `${marginTop * 0.3}px`,
              paddingLeft: `${marginLeft}px`,
              paddingRight: `${marginRight}px`,
              paddingBottom: '8px',
              borderBottom: '1px solid #e5e7eb',
            }}
          >
            <div className="text-sm text-gray-500">OpenSphere Legal Document</div>
          </div>

          {/* Content */}
          <div
            className="prose max-w-none"
            style={{
              paddingTop: `${marginTop * 0.5}px`,
              paddingBottom: `${marginBottom * 0.5}px`,
              paddingLeft: `${marginLeft}px`,
              paddingRight: `${marginRight}px`,
              minHeight: `${pageHeight - marginTop - marginBottom - 60}px`,
            }}
            dangerouslySetInnerHTML={{ __html: pageContent }}
          />

          {/* Footer */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              paddingTop: '8px',
              paddingBottom: `${marginBottom * 0.3}px`,
              paddingLeft: `${marginLeft}px`,
              paddingRight: `${marginRight}px`,
              borderTop: '1px solid #e5e7eb',
            }}
          >
            <div className="text-sm text-gray-500 text-center">
              Page {index + 1} of {totalPages}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
})

PrintableDocument.displayName = 'PrintableDocument'

export default PrintableDocument