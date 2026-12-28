import { Link } from 'react-router-dom'
import SubPage from '@/components/SubPage'
import { blogPosts } from '@/data/blogPosts'
import { formatDate } from '@/lib/formatDate'

export default function Blog() {
  return (
    <SubPage>
      <h1 className="heading">Blog</h1>
      <p className="mt-3 text-muted">Notes on testing, automation and reliability.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {blogPosts.map((p) => (
          <article key={p.id} className="panel glow flex flex-col items-start gap-2 p-6">
            <h2 className="m-0 text-[21px] font-bold leading-tight"><Link to={`/blog/${p.id}`} className="after:absolute after:inset-0">{p.title}</Link></h2>
            <div className="text-[16px] text-muted">{formatDate(p.date)}, {p.readTime}</div>
            <p className="m-0 text-[17px] leading-[1.55]">{p.excerpt}</p>
          </article>
        ))}
      </div>
    </SubPage>
  )
}
