import { AlertOctagon } from 'lucide-react'
import './ErrorBoundaryDisplay.css'

export default function ErrorBoundaryDisplay() {
  return (
    <div className="ebd" role="alert">
      <AlertOctagon size={20} className="ebd__icon" />
      <h3 className="ebd__title">Something went wrong</h3>
      <p className="ebd__msg">
        An unexpected error occurred while rendering this component.
      </p>
      <pre className="ebd__trace">TypeError: Cannot read properties of undefined (reading 'map')</pre>
      <button className="ebd__retry">Try again</button>
    </div>
  )
}
