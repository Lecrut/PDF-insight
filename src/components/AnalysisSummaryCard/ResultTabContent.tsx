import { JsonPreview } from '@/components/JsonPreview/JsonPreview'
import { amountsToItems, datesToItems } from '@/helpers/entityItems'
import type { ResultTabContentProps } from '@/types/components/analysisSummaryCard'
import { EntityList } from './EntityList'
import { KeywordsList } from './KeywordsList'
import { PartiesPanel } from './PartiesPanel'
import { SummaryPanel } from './SummaryPanel'

/** Content of the selected result tab. */
export function ResultTabContent({ tab, analysis }: ResultTabContentProps) {
  switch (tab) {
    case 'summary':
      return <SummaryPanel summary={analysis.summary} keyPoints={analysis.keyPoints} />
    case 'amounts':
      return <EntityList items={amountsToItems(analysis.amounts)} />
    case 'dates':
      return <EntityList items={datesToItems(analysis.dates)} />
    case 'parties':
      return <PartiesPanel entities={analysis.entities} />
    case 'keywords':
      return <KeywordsList keywords={analysis.keywords} />
    case 'json':
      return <JsonPreview analysis={analysis} />
  }
}
