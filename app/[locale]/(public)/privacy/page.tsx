import { privacyContent } from '@/lib/content'
import { LegalPage } from '@/components/ui/LegalPage'

export default function PrivacyPolicyPage() {
  return <LegalPage doc={privacyContent} />
}
