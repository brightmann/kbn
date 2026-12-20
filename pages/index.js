import PostIndex from '../components/PostIndex'
import { getIndexPageProps } from '../lib/post-index'

export default PostIndex

export function getStaticProps() {
  return getIndexPageProps(1)
}
