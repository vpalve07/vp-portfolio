import { useTilt } from '../hooks/useTilt'

export function TiltCard({ as: Component = 'div', className = '', children, ...props }) {
  const ref = useTilt(true)
  return (
    <Component ref={ref} className={`tilt-card ${className}`.trim()} {...props}>
      {children}
    </Component>
  )
}
