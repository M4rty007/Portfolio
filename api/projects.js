import { projects } from '../src/content.js'

export function GET() {
  return Response.json(projects)
}
