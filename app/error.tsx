'use client'

export default function ErrorPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4 text-rurikon-700">Something went wrong</h1>
      <p className="text-rurikon-600 mb-4">
        An unexpected error occurred. Please try refreshing the page.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="px-4 py-2 bg-rurikon-600 text-white rounded hover:bg-rurikon-700 transition-colors"
      >
        Reload page
      </button>
    </div>
  )
}
