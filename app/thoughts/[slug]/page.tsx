import { promises as fs } from 'fs'
import path from 'path'
import Link from 'next/link'

export const dynamicParams = false

type SlugParams = { slug: string }

type PageProps = { params: Promise<SlugParams> }

export default async function Page({ params }: PageProps) {
  const { slug } = await params
  const { default: MDXContent } = await import(`../_articles/${slug}.mdx`)

  return (
    <article
      className="thought-article text-article-copy"
      lang='en'
    >
      <Link
        href="/thoughts"
        className="inline-block mb-6 text-rurikon-400 hover:text-rurikon-700 text-base sm:text-lg eb-garamond-italic"
      >
        ← thoughts
      </Link>
      <MDXContent />
    </article>
  )
}

export async function generateStaticParams(): Promise<SlugParams[]> {
  const articles = await fs.readdir(
    path.join(process.cwd(), 'app', 'thoughts', '_articles')
  )

  return articles
    .filter((name) => name.endsWith('.mdx'))
    .map((name) => ({
      slug: name.replace(/\.mdx$/, ''),
    }))
}

type GenerateMetadataProps = { params: Promise<SlugParams> }

export async function generateMetadata({ params }: GenerateMetadataProps) {
  const { slug } = await params
  const { metadata } = await import(`../_articles/${slug}.mdx`)

  return {
    title: metadata.title,
    description: metadata.description,
  }
}
