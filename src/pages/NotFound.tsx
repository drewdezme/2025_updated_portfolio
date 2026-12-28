import { Link } from 'react-router-dom'
import SubPage from '@/components/SubPage'

export default function NotFound() {
  return (
    <SubPage>
      <h1 className="heading">That page isn't here</h1>
      <p className="mt-4">It may have moved. <Link to="/" className="link">Go to the homepage</Link></p>
    </SubPage>
  )
}
