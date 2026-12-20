import matter from 'gray-matter'
import siteConfig from '../data/config.json'

const POSTS_PER_PAGE = 5

function loadPosts() {
  const context = require.context('../posts', true, /\.md$/)
  return context.keys().map(key => {
    const slug = key.split('/').pop().slice(0, -3)
    const { data, content } = matter(context(key).default)
    return { frontmatter: data, markdownBody: content, slug }
  }).sort((a, b) => new Date(b.frontmatter.date) - new Date(a.frontmatter.date))
}

export function getIndexPagePaths() {
  const context = require.context('../posts', true, /\.md$/)
  const pageCount = Math.ceil(context.keys().length / POSTS_PER_PAGE)
  return Array.from({ length: Math.max(0, pageCount - 1) }, (_, i) => ({
    params: { page: String(i + 2) },
  }))
}

export function getIndexPageProps(page) {
  const posts = loadPosts()
  const start = (page - 1) * POSTS_PER_PAGE
  return {
    props: {
      allBlogs: posts.slice(start, start + POSTS_PER_PAGE),
      title: siteConfig.title,
      description: siteConfig.description,
      page,
      pageCount: Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE)),
    },
  }
}
