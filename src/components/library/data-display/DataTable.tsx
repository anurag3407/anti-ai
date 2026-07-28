import { useState } from 'react'
import { ArrowUp, ArrowDown } from 'lucide-react'
import './DataTable.css'

const columns = [
  { key: 'name', label: 'Component' },
  { key: 'category', label: 'Category' },
  { key: 'states', label: 'States' },
]

const rows = [
  { name: 'Floating pill navbar', category: 'Navigation', states: 8 },
  { name: 'Feature card', category: 'Cards', states: 6 },
  { name: 'Toast notification', category: 'Feedback', states: 8 },
  { name: 'Modal dialog', category: 'Overlays', states: 5 },
  { name: 'Data table', category: 'Data display', states: 4 },
]

type SortDir = 'asc' | 'desc'

export default function DataTable() {
  const [sortKey, setSortKey] = useState('name')
  const [sortDir, setSortDir] = useState<SortDir>('asc')

  const sorted = [...rows].sort((a, b) => {
    const aVal = a[sortKey as keyof typeof a]
    const bVal = b[sortKey as keyof typeof b]
    const cmp = String(aVal).localeCompare(String(bVal), undefined, { numeric: true })
    return sortDir === 'asc' ? cmp : -cmp
  })

  const handleSort = (key: string) => {
    if (key === sortKey) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
  }

  return (
    <div className="dtb">
      <table className="dtb__table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="dtb__th">
                <button className="dtb__sort-btn" onClick={() => handleSort(col.key)}>
                  {col.label}
                  {sortKey === col.key && (
                    sortDir === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />
                  )}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <tr key={row.name} className="dtb__row">
              <td className="dtb__td dtb__td--name">{row.name}</td>
              <td className="dtb__td">{row.category}</td>
              <td className="dtb__td">{row.states}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
