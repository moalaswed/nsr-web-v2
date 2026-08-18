import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./i18n/request.ts')

const nextConfig: NextConfig = {
  // Output standalone directory for optimal deployment on cPanel / Passenger Node.js environments
  output: 'standalone',
  images: {
    unoptimized: true,
  },
}

export default withNextIntl(nextConfig)
