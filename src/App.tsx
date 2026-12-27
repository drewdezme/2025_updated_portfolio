import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { blogPosts } from '@/data/blogPosts'
import Blog from '@/pages/Blog'
import BlogPost from '@/pages/BlogPost'
import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'
import Resume from '@/pages/Resume'

const home = 'Drew Hernandez, software engineer'

// Page titles, and scrolling to the right place when a link leads to another page.
function PageEffects() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    const post = blogPosts.find((p) => pathname === `/blog/${p.id}`)
    const name = post?.title ?? ({ '/blog': 'Blog', '/resume': 'Resume' } as Record<string, string>)[pathname]
    document.title = name ? `${name} | Drew Hernandez` : home
  }, [pathname])
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <PageEffects />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogPost />} />
        <Route path="/projects" element={<Navigate to="/#work" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
