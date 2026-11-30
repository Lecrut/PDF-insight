import type { ReactNode } from 'react'
import type { Analysis, AnalysisDocument, AnalysisEntities } from '@/types/analysis'

export type AnalysisSummaryCardProps = {
  analysis: Analysis
}

export type DocumentMetaProps = {
  document: AnalysisDocument
}

export type SectionProps = {
  title: string
  children: ReactNode
}

export type KeyPointsListProps = {
  points: string[]
}

export type KeywordsListProps = {
  keywords: string[]
}

/** One row in an entity list (amount, date, organization or person). */
export type EntityItem = {
  key: string
  primary: string
  secondary?: string
}

export type EntityListProps = {
  /** Optional heading – omitted when the tab name already says what the list is. */
  title?: string
  items: EntityItem[]
}

/** Tabs of the result view, in display order. */
export type ResultTabId = 'summary' | 'amounts' | 'dates' | 'parties' | 'keywords' | 'json'

export type ResultTab = {
  id: ResultTabId
  label: string
}

export type ResultTabsProps = {
  analysis: Analysis
}

export type ResultTabContentProps = {
  tab: ResultTabId
  analysis: Analysis
}

export type TabPanelProps = {
  id: string
  labelledBy: string
  children: ReactNode
}

export type SummaryPanelProps = {
  summary: string
  keyPoints: string[]
}

export type PartiesPanelProps = {
  entities: AnalysisEntities
}
