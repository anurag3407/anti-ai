import { useState } from 'react'
import { Upload, FileText } from 'lucide-react'
import './FileUploadDropzone.css'

export default function FileUploadDropzone() {
  const [dragging, setDragging] = useState(false)
  const [file, setFile] = useState<string | null>(null)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const name = e.dataTransfer.files?.[0]?.name
    if (name) setFile(name)
  }

  return (
    <div
      className={`fud ${dragging ? 'fud--dragging' : ''} ${file ? 'fud--has-file' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      role="button"
      tabIndex={0}
      aria-label="Upload file"
    >
      {file ? (
        <div className="fud__file">
          <FileText size={20} />
          <span className="fud__filename">{file}</span>
          <button className="fud__clear" onClick={() => setFile(null)}>
            Remove
          </button>
        </div>
      ) : (
        <>
          <Upload size={24} className="fud__icon" />
          <p className="fud__text">
            Drop your file here, or <span className="fud__browse">browse</span>
          </p>
          <p className="fud__hint">SVG, PNG, or JPG — max 4 MB</p>
        </>
      )}
    </div>
  )
}
