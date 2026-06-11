import { createFileRoute } from '@tanstack/react-router'
import JobSignalFinder from '../components/JobSignalFinder'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return <JobSignalFinder />
}
