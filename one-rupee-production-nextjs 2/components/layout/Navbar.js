import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-black border-b border-gray-800">
      <Link href="/" className="font-bold text-xl">One Rupee Production</Link>
      <div className="flex gap-6 items-center">
        <Link href="/podcast">Podcast</Link>
        <Link href="/content">Content</Link>
        <Link href="/production">Production</Link>
        <button className="bg-yellow-500 text-black px-4 py-2 rounded-lg text-sm font-semibold">
          Book Appointment
        </button>
      </div>
    </nav>
  )
}
