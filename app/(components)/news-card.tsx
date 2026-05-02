import Link from 'next/link'
import Image from 'next/image'
import { formatDistanceToNow } from 'date-fns'

interface NewsCardProps {
  post: {
    title: string
    slug: string
    date: string
    author: string
    category: string
    tags: string[]
    excerpt: string
    coverImage: string
    readingTime: number
  }
}

export default function NewsCard({ post }: NewsCardProps) {
  const readingTime = Math.max(1, Math.round(post.readingTime))
  return (
    <Link href={`/post/${post.slug}`} className="group">
      <article className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
        {post.coverImage && (
          <div className="relative h-48">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover"
            />
            <span className="absolute bottom-0 left-0 mx-4 mb-2 px-2 py-1 bg-black/50 text-white text-xs rounded">
              #{post.category}
            </span>
          </div>
        )}
        <div className="p-4">
          <time className="text-xs text-gray-500 mb-2">
            {formatDistanceToNow(new Date(post.date), { addSuffix: true })} ago
          </time>
          <h2 className="text-xl font-semibold line-clamp-2 mb-2">{post.title}</h2>
          <p className="text-gray-600 line-clamp-3 mb-3">{post.excerpt}</p>
          <div className="flex flex-wrap gap-2 text-sm text-gray-500">
            <span>By {post.author}</span>
            <span>• {readingTime} min read</span>
            {post.tags.map((tag) => (
              <span key={tag} className="bg-gray-200 px-2 py-0.5 rounded">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  )
}
