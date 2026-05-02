import { promises as fs } from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'

const postsDirectory = path.join(process.cwd(), 'content/posts')

export interface Post {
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

// Get all posts
export async function getAllPosts(): Promise<Post[]> {
  const fileNames = await fs.readdir(postsDirectory)
  const allPostsData = await Promise.all(
    fileNames.map(async (fileName) => {
      const slug = fileName.replace(/\.md$/, '')
      const fullPath = path.join(postsDirectory, fileName)
      const fileContents = await fs.readFile(fullPath, 'utf8')
      const matterResult = matter(fileContents)

      // Calculate reading time (words per minute = 200)
      const wordCount = matterResult.content.trim().split(/\s+/).length
      const readingTime = Math.max(1, Math.round(wordCount / 200))

      return {
        slug,
        readingTime,
        contentHtml: '', // Not needed for list view
        ...(matterResult.data as {
          title: string
          date: string
          author: string
          category: string
          tags: string[]
          excerpt: string
          coverImage: string
        }),
      }
    })
  )

  // Sort posts by date descending
  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1))
}

// Get post by slug
export async function getPostBySlug(slug: string): Promise<Post | null> {
  const fullPath = path.join(postsDirectory, `${slug}.md`)
  try {
    const fileContents = await fs.readFile(fullPath, 'utf8')
    const matterResult = matter(fileContents)

    // Convert markdown to HTML
    const processedContent = await remark()
      .use(html)
      .process(matterResult.content)
    const contentHtml = processedContent.toString()

    // Calculate reading time
    const wordCount = matterResult.content.trim().split(/\s+/).length
    const readingTime = Math.max(1, Math.round(wordCount / 200))

    return {
      slug,
      contentHtml,
      readingTime,
      ...(matterResult.data as {
        title: string
        date: string
        author: string
        category: string
        tags: string[]
        excerpt: string
        coverImage: string
      }),
    }
  } catch (error) {
    return null
  }
}

// Get posts by category
export async function getPostsByCategory(category: string): Promise<Post[]> {
  const allPosts = await getAllPosts()
  return allPosts.filter((post) => post.category === category)
}
