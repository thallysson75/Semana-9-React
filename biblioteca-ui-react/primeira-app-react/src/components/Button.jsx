const variantes = {
  primary: 'bg-blue-600 hover:bg-blue-700 text-white',
  danger: 'bg-red-600 hover:bg-red-700 text-white',
  secondary: 'bg-slate-200 hover:bg-slate-300 text-slate-800',
}

function Button({ variant = 'primary', children, ...props }) {
  return (
    <button type="button" className={`rounded-md px-4 py-2 font-medium ${variantes[variant]}`} {...props}>
      {children}
    </button>
  )
}

export default Button
