function Hero({ news }) {
  const top = news[0]

  if (!top) return null

  return (
    <div className="max-w-7xl mx-auto px-4 mt-4">

      <div className="bg-black text-white p-8 h-72 flex flex-col justify-end">

        <h2 className="text-2xl md:text-3xl font-bold">
          {top.title}
        </h2>

        <p className="text-sm text-gray-300 mt-2">
          {top.description}
        </p>

      </div>

    </div>
  )
}

export default Hero