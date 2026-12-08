import { termsContent } from '@/lib/content'
import { LegalPage } from '@/components/ui/LegalPage'

export default function TermsAndConditionsPage() {
  return <LegalPage doc={termsContent} />
}
