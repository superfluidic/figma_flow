import { Box, Container, Typography, Button, Stack, Paper } from '@mui/material';

/**
 * Figma Flow - Main Application
 *
 * This is the test environment for Figma-to-code generated components.
 * Import generated components from ./generated/ and render them here.
 *
 * Example usage:
 *   import { GeneratedCard } from './generated/GeneratedCard';
 *   <GeneratedCard title="Test" />
 */
function App() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={4}>
        {/* Header */}
        <Box>
          <Typography variant="h3" component="h1" gutterBottom>
            Figma Flow
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Test environment for Figma-to-code generated components
          </Typography>
        </Box>

        {/* Sample MUI Components */}
        <Paper elevation={2} sx={{ p: 3 }}>
          <Typography variant="h5" gutterBottom>
            MUI Components Ready
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            The theme is configured. Generated components will appear below.
          </Typography>
          <Stack direction="row" spacing={2}>
            <Button variant="contained">Primary</Button>
            <Button variant="outlined">Outlined</Button>
            <Button variant="text">Text</Button>
          </Stack>
        </Paper>

        {/* Generated Components Section */}
        <Paper elevation={1} sx={{ p: 3, bgcolor: 'grey.50' }}>
          <Typography variant="h6" gutterBottom>
            Generated Components
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Import components from <code>./generated/</code> and render them here.
          </Typography>
        </Paper>
      </Stack>
    </Container>
  );
}

export default App;
