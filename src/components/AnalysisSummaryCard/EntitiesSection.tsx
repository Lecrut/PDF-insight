import Grid from '@mui/material/Grid'
import type { EntitiesSectionProps } from '@/types/components/analysisSummaryCard'
import { EntityList } from './EntityList'
import { amountsToItems, datesToItems, namesToItems } from '@/helpers/entityItems'

export function EntitiesSection({ entities }: EntitiesSectionProps) {
  return (
    <Grid container spacing={2}>
      <EntityList title="Kwoty" items={amountsToItems(entities.amounts)} />
      <EntityList title="Daty" items={datesToItems(entities.dates)} />
      <EntityList title="Organizacje" items={namesToItems(entities.organizations)} />
      <EntityList title="Osoby" items={namesToItems(entities.people)} />
    </Grid>
  )
}
