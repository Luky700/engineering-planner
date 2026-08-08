import type { CompatibilityResult } from '../../compatibility'
import './CompatibilityWarning.css'

const ICONS: Record<CompatibilityResult['level'], string> = {
  ok: '✓',
  warning: '⚠',
  error: '✕',
}

export default function CompatibilityWarning({ result }: { result: CompatibilityResult }) {
  return (
    <div className={`compat-row compat-${result.level}`}>
      <span className="compat-icon mono">{ICONS[result.level]}</span>
      <span>{result.message}</span>
    </div>
  )
}
