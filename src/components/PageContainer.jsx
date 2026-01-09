'use client'

import { PAGE_CONFIG, inchesToPx } from '../utils/pageCalculations'

export default function PageContainer({ children, pageNumber, totalPages, showPageNumbers = true }) {
  const pageWidth = inchesToPx(PAGE_CONFIG.width)
  const pageHeight = inchesToPx(PAGE_CONFIG.height)
  const marginTop = inchesToPx(PAGE_CONFIG.marginTop)
  const marginBottom = inchesToPx(PAGE_CONFIG.marginBottom)
  const marginLeft = inchesToPx(PAGE_CONFIG.marginLeft)
  const marginRight = inchesToPx(PAGE_CONFIG.marginRight)

  return (
    <div 
      className="page-container bg-white shadow-lg mx-auto mb-8 relative print:shadow-none print:mb-0"
      style={{
        width: `${pageWidth}px`,
        minHeight: `${pageHeight}px`,
      }}
    >
      {/* Header */}
      <div 
        className="border-b border-gray-200 print:border-gray-300"
        style={{
          paddingTop: `${marginTop * 0.3}px`,
          paddingLeft: `${marginLeft}px`,
          paddingRight: `${marginRight}px`,
          paddingBottom: '8px',
        }}
      >
        <div className="text-sm text-gray-500">OpenSphere Legal Document</div>
      </div>

      {/* Content Area */}
      <div 
        style={{
          paddingTop: `${marginTop * 0.5}px`,
          paddingBottom: `${marginBottom * 0.5}px`,
          paddingLeft: `${marginLeft}px`,
          paddingRight: `${marginRight}px`,
          minHeight: `${pageHeight - marginTop - marginBottom - 60}px`,
        }}
      >
        {children}
      </div>

      {/* Footer with Page Number */}
      {showPageNumbers && (
        <div 
          className="absolute bottom-0 left-0 right-0 border-t border-gray-200 print:border-gray-300"
          style={{
            paddingTop: '8px',
            paddingBottom: `${marginBottom * 0.3}px`,
            paddingLeft: `${marginLeft}px`,
            paddingRight: `${marginRight}px`,
          }}
        >
          <div className="text-sm text-gray-500 text-center">
            Page {pageNumber} of {totalPages}
          </div>
        </div>
      )}
    </div>
  )
}