import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SmilePlus } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex flex-1 items-center justify-center py-20">
      <div className="text-center">
        <SmilePlus className="mx-auto h-16 w-16 text-primary/40" />
        <h1 className="mt-6 font-heading text-6xl font-bold text-neutral-900">404</h1>
        <p className="mt-4 text-lg text-neutral-600">Page not found</p>
        <p className="mt-2 text-sm text-neutral-500">The page you are looking for does not exist.</p>
        <Link href="/">
          <Button className="mt-8">Go Home</Button>
        </Link>
      </div>
    </div>
  )
}
