import Link from 'next/link'

const categories = [
  { name: 'Web APIs', slug: 'web-apis' },
  { name: 'JS', slug: 'js' },
  { name: 'CSS', slug: 'css' },
  { name: 'Tooling', slug: 'tooling' },
  { name: 'Browsers', slug: 'browsers' },
  { name: 'AI/ML', slug: 'ai-ml' },
]

export default function CategoryNav() {
  return (
    <nav className="mt-4 flex flex-wrap gap-2">
      {categories.map(({ name, slug }) => (
        <Link
          key={slug}
          href={`/category/${slug}`}
          className="px-3 py-1 bg-gray-200 rounded-full text-sm font-medium hover:bg-gray-300 transition"
        >
          {name}
        </Link>
      ))}
    </nav>
  )
}
