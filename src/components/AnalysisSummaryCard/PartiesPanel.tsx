import Grid from '@mui/material/Grid'
import { namesToItems } from '@/helpers/entityItems'
import type { PartiesPanelProps } from '@/types/components/analysisSummaryCard'
import { EntityList } from './EntityList'

/** Organizations and people side by side (stacked on narrow screens). */
export function PartiesPanel({ entities }: PartiesPanelProps) {
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, sm: 6 }}>
        <EntityList title="Organizacje" items={namesToItems(entities.organizations)} />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <EntityList title="Osoby" items={namesToItems(entities.people)} />
      </Grid>
    </Grid>
  )
}
