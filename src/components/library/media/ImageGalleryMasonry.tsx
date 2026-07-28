import './ImageGalleryMasonry.css'

const images = [
  { h: 180, label: 'Hero shot' },
  { h: 120, label: 'Detail' },
  { h: 200, label: 'Full page' },
  { h: 140, label: 'Mobile' },
  { h: 160, label: 'Dark mode' },
  { h: 100, label: 'Icon set' },
]

export default function ImageGalleryMasonry() {
  return (
    <div className="igm">
      {images.map((img, i) => (
        <figure key={i} className="igm__item" style={{ height: img.h }}>
          <span className="igm__label">{img.label}</span>
        </figure>
      ))}
    </div>
  )
}
