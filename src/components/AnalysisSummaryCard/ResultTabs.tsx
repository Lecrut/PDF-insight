import { useId, useState } from 'react'
import Box from '@mui/material/Box'
import Tab from '@mui/material/Tab'
import Tabs from '@mui/material/Tabs'
import { resultTabs } from '@/helpers/resultTabs'
import type { ResultTabId, ResultTabsProps } from '@/types/components/analysisSummaryCard'
import { ResultTabContent } from './ResultTabContent'
import { TabPanel } from './TabPanel'

/**
 * Result sections as tabs. Keyboard: Tab enters the tab list, ←/→ switch tabs
 * (selection follows focus), Home/End jump to the first/last tab.
 */
export function ResultTabs({ analysis }: ResultTabsProps) {
  const [active, setActive] = useState<ResultTabId>('summary')
  const baseId = useId()
  const tabId = (id: ResultTabId) => `${baseId}-tab-${id}`
  const panelId = (id: ResultTabId) => `${baseId}-panel-${id}`

  return (
    <Box>
      <Tabs
        value={active}
        onChange={(_event, value: ResultTabId) => setActive(value)}
        variant="scrollable"
        scrollButtons="auto"
        allowScrollButtonsMobile
        selectionFollowsFocus
        aria-label="Sekcje wyniku analizy"
        sx={{
          borderBottom: 1,
          borderColor: 'divider',
          // show (faded) instead of an empty gap when a scroll direction is unavailable
          '& .MuiTabs-scrollButtons.Mui-disabled': { opacity: 0.3 },
        }}
      >
        {resultTabs(analysis).map((tab) => (
          <Tab
            key={tab.id}
            value={tab.id}
            label={tab.label}
            id={tabId(tab.id)}
            aria-controls={panelId(tab.id)}
          />
        ))}
      </Tabs>
      <TabPanel id={panelId(active)} labelledBy={tabId(active)}>
        <ResultTabContent tab={active} analysis={analysis} />
      </TabPanel>
    </Box>
  )
}
