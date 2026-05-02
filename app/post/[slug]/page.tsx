import { notFound } from 'next/navigation'
import { getPostBySlug } from '@/lib/posts'
import PostPage from '@/app/(components)/post-page'

export default async function PostPageRoute({
  params,
}: {
  params: { slug: string }
}) {
  const post = await getPostBySlug(params.slug)
  if (!post) notFound()
  return <PostPage post={post} />
}
