import { AlertTriangle } from 'lucide-react'
import './AlertBanner.css'

export default function AlertBanner() {
  return (
    <div className="alb" role="alert">
      <AlertTriangle size={16} className="alb__icon" />
      <p className="alb__text">
        <strong>Heads up:</strong> This component requires design tokens from v2.4+.
        Update your token file before upgrading.
      </p>
    </div>
  )
}
