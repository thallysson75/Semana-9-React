const variantes = {
  success: 'bg-green-100 text-green-800',
  error: 'bg-red-100 text-red-800',
  warning: 'bg-yellow-100 text-yellow-800',
}

function Alert({ variant = 'success', children }) {
  return (
    <div role="alert" className={`rounded-md p-3 ${variantes[variant]}`}>
      {children}
    </div>
  )
}

export default Alert
