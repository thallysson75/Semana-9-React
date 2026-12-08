const variantes = {
  blue: 'bg-blue-100 text-blue-800',
  green: 'bg-green-100 text-green-800',
}

function Badge({ variant = 'blue', children }) {
  return <span className={`rounded-full px-3 py-1 text-sm ${variantes[variant]}`}>{children}</span>
}

export default Badge
