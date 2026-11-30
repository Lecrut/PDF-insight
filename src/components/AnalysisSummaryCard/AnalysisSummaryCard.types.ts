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

export type EntitiesSectionProps = {
  entities: AnalysisEntities
}

/** One row in an entity list (amount, date, organization or person). */
export type EntityItem = {
  key: string
  primary: string
  secondary?: string
}

export type EntityListProps = {
  title: string
  items: EntityItem[]
}
