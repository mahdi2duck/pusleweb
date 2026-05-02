import Link from 'next/link'
import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'

export default function Navbar() {
  const { setTheme, theme } = useTheme()
  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
        <div className="flex-shrink-0 flex items-center space-x-3">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold">pusleWEB</span>
          </Link>
        </div>
        <div className="hidden md:flex md:items-center md:space-x-6">
          <Link href="/" className="text-gray-600 hover:text-gray-900">Latest</Link>
          <Link href="/category/web-apis" className="text-gray-600 hover:text-gray-900">Web APIs</Link>
          <Link href="/category/js" className="text-gray-600 hover:text-gray-900">JS</Link>
          <Link href="/category/css" className="text-gray-600 hover:text-gray-900">CSS</Link>
          <Link href="/category/tooling" className="text-gray-600 hover:text-gray-900">Tooling</Link>
          <Link href="/category/browsers" className="text-gray-600 hover:text-gray-900">Browsers</Link>
          <Link href="/category/ai-ml" className="text-gray-600 hover:text-gray-900">AI/ML</Link>
        </div>
        <div className="flex items-center space-x-4">
          <Link href="/newsletter" className="text-gray-600 hover:text-gray-900">
            Newsletter
          </Link>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle theme"
            className="p-2 rounded hover:bg-gray-100"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </nav>
  )
}
