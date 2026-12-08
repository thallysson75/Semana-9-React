function Card({ titulo, children }) {
  return (
    <section className="space-y-3 rounded-lg bg-white p-5 shadow">
      <h2 className="text-lg font-semibold">{titulo}</h2>
      {children}
    </section>
  )
}

export default Card
