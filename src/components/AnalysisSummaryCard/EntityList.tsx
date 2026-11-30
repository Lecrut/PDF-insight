import Box from '@mui/material/Box'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import Typography from '@mui/material/Typography'
import type { EntityListProps } from '@/types/components/analysisSummaryCard'
import { EmptyValue } from './EmptyValue'

export function EntityList({ title, items }: EntityListProps) {
  return (
    <Box>
      {title && (
        <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
      )}
      {items.length === 0 ? (
        <EmptyValue />
      ) : (
        <List dense disablePadding>
          {items.map((item) => (
            <ListItem key={item.key} disableGutters>
              <ListItemText
                primary={item.primary}
                secondary={item.secondary}
                sx={{ overflowWrap: 'anywhere' }}
              />
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  )
}
