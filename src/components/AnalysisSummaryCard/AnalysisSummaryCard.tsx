import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Divider from '@mui/material/Divider'
import Typography from '@mui/material/Typography'
import type { AnalysisSummaryCardProps } from '@/types/components/analysisSummaryCard'
import { DocumentMeta } from './DocumentMeta'
import { EntitiesSection } from './EntitiesSection'
import { KeyPointsList } from './KeyPointsList'
import { KeywordsList } from './KeywordsList'
import { Section } from './Section'

export function AnalysisSummaryCard({ analysis }: AnalysisSummaryCardProps) {
  return (
    <Card component="article" aria-label="Wynik analizy dokumentu">
      <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
        <DocumentMeta document={analysis.document} />
        <Divider sx={{ my: 3 }} />

        <Section title="Podsumowanie">
          <Typography sx={{ lineHeight: 1.7 }}>{analysis.summary}</Typography>
        </Section>
        <Section title="Kluczowe punkty">
          <KeyPointsList points={analysis.keyPoints} />
        </Section>
        <Section title="Wykryte dane">
          <EntitiesSection entities={analysis.entities} />
        </Section>
        <Section title="Słowa kluczowe">
          <KeywordsList keywords={analysis.keywords} />
        </Section>
      </CardContent>
    </Card>
  )
}
