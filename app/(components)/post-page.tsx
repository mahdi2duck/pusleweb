import { formatDistanceToNow } from 'date-fns'

interface PostPageProps {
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
    contentHtml: string
  }
}

export default function PostPage({ post }: PostPageProps) {
  return (
    <article className="prose prose-lg mx-auto py-8">
      <header className="mb-8">
        {post.coverImage && (
          <div className="relative h-64">
            <img
              src={post.coverImage}
              alt={post.title}
              className="object-cover w-full h-full rounded-t-lg"
            />
            <span className="absolute bottom-0 left-0 mx-4 mb-2 px-2 py-1 bg-black/50 text-white text-xs rounded">
              #{post.category}
            </span>
          </div>
        )}
        <div className="mt-6">
          <time className="text-sm text-gray-500 mb-2">
            {formatDistanceToNow(new Date(post.date), { addSuffix: true })} ago
          </time>
          <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
          <div className="flex flex-wrap gap-2 text-sm text-gray-500">
            <span>By {post.author}</span>
            <span>• {post.readingTime} min read</span>
            {post.tags.map((tag) => (
              <span key={tag} className="bg-gray-200 px-2 py-0.5 rounded">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </header>

      <div
        className="prose dark:prose-invert"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </article>
  )
}
