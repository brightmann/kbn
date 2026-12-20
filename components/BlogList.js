import Link from 'next/link'
import ReactMarkdown from 'react-markdown'

const BlogList = ({ allBlogs }) => {
  function truncateSummary(content) {
    return content.slice(0, 200).trimEnd()
  }

  function reformatDate(fullDate) {
    const date = new Date(fullDate)
    return date.toDateString().slice(4)
  }

  return (
    <>
      <ul className="list">
        {allBlogs.map(post => (
          <li key={post.slug}>
            <Link href={{ pathname: `/blog/${post.slug}` }}>
              <a>
                {post.frontmatter.hero_image && (
                  <div className="hero_image">
                    <img src={post.frontmatter.hero_image} alt="" />
                  </div>
                )}
                <div className="blog__info">
                  <h2>{post.frontmatter.title}</h2>
                  <h3>{reformatDate(post.frontmatter.date)}</h3>
                  <div className="blog__excerpt">
                    <ReactMarkdown
                      source={truncateSummary(post.markdownBody)}
                      renderers={{ link: 'span', image: () => null }}
                    />
                  </div>
                </div>
              </a>
            </Link>
          </li>
        ))}
      </ul>
      <style jsx>
        {`
          a:hover {
            opacity: 1;
          }
          a:hover div.hero_image img {
            opacity: 0.8;
            transition: opacity 0.3s ease;
          }
          a:hover .blog__info h2,
          a:hover .blog__info h3,
          a:hover .blog__excerpt {
            transform: translateX(10px);
            transition: transform 0.5s ease-out;
          }
          .hero_image {
            width: 100%;
            height: 33vh;
            overflow: hidden;
          }
          .hero_image img {
            object-fit: cover;
            object-position: 50% 50%;
            opacity: 1;
            transition: opacity 0.3s ease;
            min-height: 100%;
          }
          .blog__info {
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: 1.5rem 1.25rem;
            transform: translateX(0px);
            transition: transform 0.3s ease-in;
            min-width: 0;
            flex: 1;
          }
          .blog__info h2,
          .blog__info h3,
          .blog__excerpt {
            transform: translateX(0px);
            transition: transform 0.5s ease-out;
          }
          li {
            margin-bottom: 0;
            border-bottom: 1px solid #ebebeb;
          }
          li > a {
            display: flex;
            flex-direction: column;
          }
          h2 {
            margin-bottom: 0.5rem;
          }
          h3 {
            margin-bottom: 1rem;
          }
          .blog__excerpt {
            max-width: 900px;
            overflow-wrap: break-word;
          }
          @media (min-width: 768px) {
            li > a {
              flex-direction: row;
            }
            .hero_image {
              flex: 0 0 30%;
              height: 33.333vh;
              min-height: 250px;
            }
            .hero_image img {
              min-width: 100%;
              height: 100%;
              width: auto;
              min-height: 0;
            }
          }
          @media (min-width: 1280px) {
            .blog__info {
              padding: 3rem;
            }
            h3 {
              margin-bottom: 1.2rem;
            }
          }
        `}
      </style>
    </>
  )
}

export default BlogList
