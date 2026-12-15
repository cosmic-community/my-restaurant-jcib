import { cookies } from 'next/headers'
import { createBucketClient } from '@cosmicjs/sdk'

type BucketConfig = Parameters<typeof createBucketClient>[0]

/**
 * Server-only Cosmic client. When a preview token is present (set by the
 * cosmic_preview cookie), it is passed to the SDK so drafts can be read.
 */
export async function getCosmic() {
  let previewToken: string | undefined
  try {
    const cookieStore = await cookies()
    previewToken = cookieStore.get('cosmic_preview')?.value || undefined
  } catch {
    previewToken = undefined
  }

  const config = {
    bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
    readKey: process.env.COSMIC_READ_KEY as string,
    ...(previewToken ? { previewToken } : { apiEnvironment: 'staging' }),
  } as BucketConfig

  const cosmic = createBucketClient(config)
  return { cosmic, previewToken }
}
