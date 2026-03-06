// =============================================================================
// GlobalStyles – Styled Components createGlobalStyle
// Sets up the dark-themed base styles, fonts, and CSS custom properties.
// =============================================================================

import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  /* Google Fonts – Inter for clean modern look */
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

  :root {
    --bg-primary:    #0f111a;
    --bg-secondary:  #1a1d2e;
    --bg-card:       rgba(30, 34, 56, 0.7);
    --accent:        #6c63ff;
    --accent-light:  #8b83ff;
    --accent-glow:   rgba(108, 99, 255, 0.35);
    --text-primary:  #e4e6f0;
    --text-secondary:#8b8ea8;
    --success:       #10b981;
    --danger:        #ef4444;
    --warning:       #f59e0b;
    --border:        rgba(255, 255, 255, 0.08);
    --glass-bg:      rgba(255, 255, 255, 0.04);
    --glass-border:  rgba(255, 255, 255, 0.1);
    --shadow:        0 8px 32px rgba(0, 0, 0, 0.4);
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    background: var(--bg-primary);
    color: var(--text-primary);
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* Subtle animated gradient background */
  #root {
    min-height: 100vh;
    background: 
      radial-gradient(ellipse at 10% 20%, rgba(108, 99, 255, 0.08) 0%, transparent 50%),
      radial-gradient(ellipse at 90% 80%, rgba(16, 185, 129, 0.06) 0%, transparent 50%),
      var(--bg-primary);
  }

  a {
    text-decoration: none;
    color: var(--accent);
  }

  /* Override Ant Design & Bootstrap dark theme clashes */
  .ant-pagination .ant-pagination-item a {
    color: var(--text-primary);
  }
  .ant-pagination .ant-pagination-item-active {
    background: var(--accent);
    border-color: var(--accent);
  }
  .ant-pagination .ant-pagination-item-active a {
    color: #fff;
  }
  .ant-empty-description {
    color: var(--text-secondary);
  }
`;

export default GlobalStyles;
