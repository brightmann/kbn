import PostIndex from '../../components/PostIndex'
import { getIndexPagePaths, getIndexPageProps } from '../../lib/post-index'

export default PostIndex

export function getStaticPaths() {
  return { paths: getIndexPagePaths(), fallback: false }
}

export function getStaticProps({ params }) {
  return getIndexPageProps(Number(params.page))
}
