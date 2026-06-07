import type { Preview } from '@storybook/react'
// CSS is imported in PhHtmlEditor.tsx during dev via Vite

const preview: Preview = {
  parameters: {
    layout: 'padded',
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#ffffff' },
        { name: 'dark', value: '#1f2937' },
      ],
    },
  },
}

export default preview
