// =============================================================================
// StyledComponents – Reusable Styled Components
// Demonstrates: styled-components for custom themed UI (glassmorphism, etc.)
// =============================================================================

import styled, { keyframes } from 'styled-components';

/* ─── Animations ─────────────────────────────────────────────────────────── */

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

const pulseGlow = keyframes`
  0%, 100% { box-shadow: 0 0 8px var(--accent-glow); }
  50%      { box-shadow: 0 0 20px var(--accent-glow); }
`;

/* ─── Glass Container ────────────────────────────────────────────────────── */

export const GlassContainer = styled.div`
  background: var(--glass-bg);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--glass-border);
  border-radius: 16px;
  padding: ${({ $p }) => $p || '24px'};
  box-shadow: var(--shadow);
`;

/* ─── Patient Card ───────────────────────────────────────────────────────── */

export const StyledCard = styled.div`
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  animation: ${fadeInUp} 0.4s ease-out both;
  animation-delay: ${({ $index }) => ($index || 0) * 0.05}s;

  &:hover {
    transform: translateY(-4px);
    border-color: var(--accent);
    box-shadow: 0 12px 40px rgba(108, 99, 255, 0.15);
    background: rgba(108, 99, 255, 0.06);
  }
`;

/* ─── Badge ──────────────────────────────────────────────────────────────── */

export const StyledBadge = styled.span`
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.4px;
  background: ${({ $variant }) => {
        switch ($variant) {
            case 'success': return 'rgba(16, 185, 129, 0.15)';
            case 'danger': return 'rgba(239, 68, 68, 0.15)';
            case 'warning': return 'rgba(245, 158, 11, 0.15)';
            default: return 'rgba(108, 99, 255, 0.15)';
        }
    }};
  color: ${({ $variant }) => {
        switch ($variant) {
            case 'success': return '#10b981';
            case 'danger': return '#ef4444';
            case 'warning': return '#f59e0b';
            default: return '#8b83ff';
        }
    }};
`;

/* ─── Search Input Wrapper ───────────────────────────────────────────────── */

export const SearchWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 480px;

  input {
    width: 100%;
    padding: 12px 20px 12px 48px;
    background: var(--bg-secondary);
    border: 1px solid var(--border);
    border-radius: 12px;
    color: var(--text-primary);
    font-size: 0.95rem;
    font-family: 'Inter', sans-serif;
    transition: all 0.25s ease;

    &::placeholder {
      color: var(--text-secondary);
    }

    &:focus {
      outline: none;
      border-color: var(--accent);
      box-shadow: 0 0 0 3px var(--accent-glow);
    }
  }

  .search-icon {
    position: absolute;
    left: 16px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--text-secondary);
    font-size: 1.1rem;
  }
`;

/* ─── Animated Button ────────────────────────────────────────────────────── */

export const AnimatedButton = styled.button`
  padding: 10px 24px;
  background: linear-gradient(135deg, var(--accent), var(--accent-light));
  border: none;
  border-radius: 10px;
  color: #fff;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.25s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px var(--accent-glow);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

/* ─── Page Header ────────────────────────────────────────────────────────── */

export const PageHeader = styled.div`
  margin-bottom: 32px;

  h1 {
    font-size: 1.8rem;
    font-weight: 700;
    background: linear-gradient(135deg, var(--text-primary), var(--accent-light));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  p {
    color: var(--text-secondary);
    margin-top: 6px;
    font-size: 0.95rem;
  }
`;

/* ─── Detail Card ────────────────────────────────────────────────────────── */

export const DetailCard = styled(GlassContainer)`
  animation: ${fadeInUp} 0.5s ease-out both;
`;

/* ─── Note Card ──────────────────────────────────────────────────────────── */

export const NoteCard = styled.div`
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 14px 18px;
  margin-bottom: 10px;
  animation: ${fadeInUp} 0.3s ease-out both;

  .note-text {
    color: var(--text-primary);
    font-size: 0.9rem;
  }

  .note-date {
    color: var(--text-secondary);
    font-size: 0.75rem;
    margin-top: 6px;
  }
`;

/* ─── Skeleton Loader ────────────────────────────────────────────────────── */

export const SkeletonBar = styled.div`
  height: ${({ $h }) => $h || '16px'};
  width: ${({ $w }) => $w || '100%'};
  border-radius: 8px;
  background: linear-gradient(
    90deg,
    var(--bg-secondary) 25%,
    rgba(255, 255, 255, 0.06) 50%,
    var(--bg-secondary) 75%
  );
  background-size: 200% 100%;
  animation: ${shimmer} 1.5s infinite;
`;

/* ─── Stats Card ─────────────────────────────────────────────────────────── */

export const StatsCard = styled.div`
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 14px;
  padding: 20px 24px;
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    border-color: var(--accent);
    animation: ${pulseGlow} 2s infinite;
  }

  .stats-value {
    font-size: 2rem;
    font-weight: 700;
    color: var(--accent-light);
  }

  .stats-label {
    font-size: 0.85rem;
    color: var(--text-secondary);
    margin-top: 4px;
    text-transform: uppercase;
    letter-spacing: 1px;
  }
`;

/* ─── Avatar ─────────────────────────────────────────────────────────────── */

export const Avatar = styled.img`
  width: ${({ $size }) => $size || '48px'};
  height: ${({ $size }) => $size || '48px'};
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--accent);
`;
