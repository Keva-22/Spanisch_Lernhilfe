import { useToast } from '../lib/toast.ts'

export default function Toast() {
  const message = useToast()
  return (
    <div className={message ? 'toast on' : 'toast'} role="status">
      {message}
    </div>
  )
}
