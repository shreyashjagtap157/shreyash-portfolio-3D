// Semantic design tokens. Each theme sets the same keys; CSS reads them as --bg, --fg, etc.
export const themes = {
  void: {
    label: 'Void',
    bg: '#05060a', surface: 'rgba(255,255,255,0.03)', fg: '#e8ecf6', muted: '#8b93a7',
    line: 'rgba(255,255,255,0.10)', accent: '#7cf7ff', accent2: '#8b5cf6',
  },
  orbital: {
    label: 'Orbital',
    bg: '#0a0b12', surface: 'rgba(255,255,255,0.035)', fg: '#f2f0ff', muted: '#9aa0b8',
    line: 'rgba(255,255,255,0.12)', accent: '#ffb86b', accent2: '#ff5c8a',
  },
  blueprint: {
    label: 'Blueprint',
    bg: '#06213a', surface: 'rgba(79,209,255,0.06)', fg: '#dff1ff', muted: '#7fa6c8',
    line: 'rgba(79,209,255,0.22)', accent: '#4fd1ff', accent2: '#ffffff',
  },
  aurora: {
    label: 'Aurora',
    bg: '#070d0c', surface: 'rgba(93,255,176,0.04)', fg: '#e9fff7', muted: '#8fb5a6',
    line: 'rgba(93,255,176,0.16)', accent: '#5dffb0', accent2: '#8a7dff',
  },
};
