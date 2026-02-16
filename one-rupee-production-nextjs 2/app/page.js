export default function Home() {
  return (
    <div className="text-center py-24 px-6">
      <h1 className="text-5xl font-bold mb-6">
        Where Creativity Meets Production
      </h1>
      <p className="opacity-70 mb-12">
        From Podcasts to Music Videos — We Create Stories That Sell.
      </p>
      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        <a href="/podcast" className="bg-gray-900 p-10 rounded-2xl hover:border-yellow-500 border transition">
          <h3 className="text-2xl font-bold mb-4">One Rupee Podcast</h3>
          <p className="opacity-70">Premium podcast production services.</p>
        </a>
        <a href="/content" className="bg-gray-900 p-10 rounded-2xl hover:border-yellow-500 border transition">
          <h3 className="text-2xl font-bold mb-4">One Rupee Content</h3>
          <p className="opacity-70">Marketing videos & brand storytelling.</p>
        </a>
        <a href="/production" className="bg-gray-900 p-10 rounded-2xl hover:border-yellow-500 border transition">
          <h3 className="text-2xl font-bold mb-4">One Rupee Production</h3>
          <p className="opacity-70">Events & cinematic production.</p>
        </a>
      </div>
    </div>
  )
}
