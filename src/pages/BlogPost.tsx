import { Link, useParams } from 'react-router-dom'
import SubPage from '@/components/SubPage'
import { blogPosts } from '@/data/blogPosts'
import { formatDate } from '@/lib/formatDate'
import NotFound from './NotFound'

export default function BlogPost() {
  const { id } = useParams()
  const post = blogPosts.find((p) => p.id === id)
  if (!post) return <NotFound />
  return (
    <SubPage>
      <article className="max-w-[720px]">
        <Link to="/blog" className="link">All posts</Link>
        <h1 className="heading mt-6">{post.title}</h1>
        <div className="mt-3 text-[16px] text-muted">{formatDate(post.date)}, {post.readTime}</div>
        {/* Post text is written in this repo, never typed in by visitors */}
        <div className="prose-post mt-8" dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
    </SubPage>
  )
}
