'use client'

'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { TextAlign } from '@tiptap/extension-text-align'
import { Underline } from '@tiptap/extension-underline'
import { Table } from '@tiptap/extension-table'
import { TableRow } from '@tiptap/extension-table-row'
import { TableCell } from '@tiptap/extension-table-cell'
import { TableHeader } from '@tiptap/extension-table-header'
import { useRef, useEffect } from 'react'
import { useReactToPrint } from 'react-to-print'
// import html2pdf from 'html2pdf.js'

import EditorToolbar from './EditorToolbar'
import PageContainer from './PageContainer'
import PrintableDocument from './PrintableDocument'
import { usePagination } from '../hooks/usePagination'

export default function DocumentEditor() {
  const printRef = useRef()
  
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Underline,
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: `
      <h1>Legal Document Title</h1>
      <p>This is a professional document editor designed for OpenSphere's legal workflow tools. The editor provides real-time pagination that matches US Letter size (8.5" x 11") with standard 1-inch margins.</p>
      <h2>Key Features</h2>
      <ul>
        <li>Real-time visual page breaks as you type</li>
        <li>WYSIWYG print output - what you see is what you print</li>
        <li>Support for standard formatting including headings, lists, and tables</li>
        <li>Graceful handling of long paragraphs that span multiple pages</li>
        <li>Professional headers and footers with page numbers</li>
      </ul>
      <h2>Document Formatting</h2>
      <p>The editor supports various formatting options accessible through the toolbar above. You can apply bold, italic, and underline styles, create headings at different levels, and organize content with bullet points or numbered lists.</p>
      <h3>Tables</h3>
      <p>Tables are fully supported and will properly break across pages when needed:</p>
      <table>
        <tr>
          <th>Column 1</th>
          <th>Column 2</th>
          <th>Column 3</th>
        </tr>
        <tr>
          <td>Data 1</td>
          <td>Data 2</td>
          <td>Data 3</td>
        </tr>
        <tr>
          <td>Data 4</td>
          <td>Data 5</td>
          <td>Data 6</td>
        </tr>
      </table>
      <h2>Page Management</h2>
      <p>Page breaks are calculated automatically based on content height. The system accounts for all margins and ensures content flows naturally across pages.</p>
      <p>Long paragraphs that exceed page height will automatically continue on the next page. This is a long paragraph to demonstrate how content flows across page boundaries. The pagination system monitors content height in real-time and updates page breaks as you type or edit. This ensures that what you see on screen will match exactly what prints or exports to PDF.</p>
      <h2>Export Options</h2>
      <p>Use the toolbar buttons to:</p>
      <ol>
        <li>Print the document directly to your printer</li>
        <li>Export to PDF format for sharing or archiving</li>
      </ol>
      <p>Both options preserve all formatting, page breaks, and layout exactly as displayed in the editor.</p>
    `,
    editorProps: {
      attributes: {
        class: 'prose max-w-none focus:outline-none',
      },
    },
  })

  const { pageBreaks, totalPages } = usePagination(editor)

  // Print handler
  const handlePrint = useReactToPrint({
    content: () => printRef.current,
    documentTitle: 'OpenSphere Document',
  })

  // PDF export handler
  const handleExportPDF = () => {
    if (!editor) return

    const element = printRef.current
    const opt = {
      margin: 0,
      filename: 'opensphere-document.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
    }

    html2pdf().set(opt).from(element).save()
  }

  // Insert visual page breaks in the editor
  useEffect(() => {
    if (!editor) return

    const editorElement = document.querySelector('.ProseMirror')
    if (!editorElement) return

    // Remove existing page break markers
    const existingBreaks = editorElement.querySelectorAll('.page-break')
    existingBreaks.forEach(br => br.remove())

    // Insert new page break markers
    const blocks = Array.from(editorElement.children).filter(
      child => !child.classList.contains('page-break')
    )
    
    pageBreaks.forEach(pageBreak => {
      const targetBlock = blocks[pageBreak.afterIndex]
      if (targetBlock && targetBlock.nextSibling) {
        const breakMarker = document.createElement('div')
        breakMarker.className = 'page-break no-print'
        breakMarker.contentEditable = 'false'
        targetBlock.parentNode.insertBefore(breakMarker, targetBlock.nextSibling)
      } else if (targetBlock && !targetBlock.nextSibling) {
        // Insert at end if it's the last block
        const breakMarker = document.createElement('div')
        breakMarker.className = 'page-break no-print'
        breakMarker.contentEditable = 'false'
        targetBlock.parentNode.appendChild(breakMarker)
      }
    })
  }, [pageBreaks, editor])

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Toolbar */}
      <EditorToolbar 
        editor={editor} 
        onPrint={handlePrint}
        onExportPDF={handleExportPDF}
      />

      {/* Editor Container */}
      <div className="py-8">
        <PageContainer pageNumber={1} totalPages={totalPages}>
          <EditorContent editor={editor} />
        </PageContainer>
      </div>

      {/* Hidden printable version */}
      <div className="hidden">
        <PrintableDocument
          ref={printRef}
          content={editor?.getHTML()}
          pageBreaks={pageBreaks}
          totalPages={totalPages}
        />
      </div>

      {/* Page Info */}
      <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-3 no-print">
        <div className="text-sm text-gray-600">
          Total Pages: <span className="font-semibold">{totalPages}</span>
        </div>
      </div>
    </div>
  )
}