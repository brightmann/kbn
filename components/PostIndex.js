import Link from 'next/link'
import Layout from './Layout'
import BlogList from './BlogList'

function PageLink({ page, children }) {
  if (page === 1) return <Link href="/"><a>{children}</a></Link>
  return (
    <Link href="/page/[page]" as={`/page/${page}`}>
      <a>{children}</a>
    </Link>
  )
}

export default function PostIndex({ allBlogs, title, description, page, pageCount }) {
  return (
    <Layout pathname="/" siteTitle={title} siteDescription={description}>
      <section>
        <BlogList allBlogs={allBlogs} />
        {pageCount > 1 && (
          <nav aria-label="Blog pagination">
            {page > 1 && <PageLink page={page - 1}>Newer posts</PageLink>}
            <span>Page {page} of {pageCount}</span>
            {page < pageCount && <PageLink page={page + 1}>Older posts</PageLink>}
          </nav>
        )}
      </section>
      <style jsx>{`
        nav {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 0.875rem;
          padding: 1.5rem 1.25rem;
        }
        nav :global(a) {
          text-decoration: underline;
        }
      `}</style>
    </Layout>
  )
}
