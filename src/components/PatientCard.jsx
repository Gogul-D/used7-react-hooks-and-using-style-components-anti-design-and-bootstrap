// =============================================================================
// PatientCard Component
// Demonstrates: useCallback (memoized click handler), useNavigate (routing)
// =============================================================================

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { StyledCard, StyledBadge, Avatar } from '../styles/StyledComponents';
import styled from 'styled-components';

/* Styled-components: card layout helper */
const CardBody = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const CardInfo = styled.div`
  flex: 1;

  .patient-name {
    font-weight: 600;
    font-size: 1rem;
    color: var(--text-primary);
    margin-bottom: 4px;
  }

  .patient-meta {
    color: var(--text-secondary);
    font-size: 0.8rem;
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 6px;
  }
`;

const CardActions = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
`;

/**
 * PatientCard – renders a single patient summary.
 * Wrapped in React.memo to prevent re-renders when parent re-renders
 * with the same props (works with useCallback in the parent).
 */
const PatientCard = React.memo(({ patient, index, onSelect }) => {
    // --- useNavigate: programmatic route navigation ---
    const navigate = useNavigate();

    const handleClick = () => {
        if (onSelect) onSelect(patient.id);
        navigate(`/patient/${patient.id}`);
    };

    // Derive a "health status" badge from the age for demo purposes
    const getStatus = (age) => {
        if (age < 30) return { label: 'Healthy', variant: 'success' };
        if (age < 50) return { label: 'Regular', variant: 'warning' };
        return { label: 'Priority', variant: 'danger' };
    };

    const status = getStatus(patient.age);

    return (
        <StyledCard $index={index} onClick={handleClick} role="button" tabIndex={0}>
            <CardBody>
                <Avatar
                    src={patient.image}
                    alt={`${patient.firstName} ${patient.lastName}`}
                    $size="52px"
                />
                <CardInfo>
                    <div className="patient-name">
                        {patient.firstName} {patient.lastName}
                    </div>
                    <div className="patient-meta">
                        <span>📧 {patient.email}</span>
                        <span>🎂 Age {patient.age}</span>
                        <span>🏙️ {patient.address?.city || 'N/A'}</span>
                    </div>
                </CardInfo>
                <CardActions>
                    <StyledBadge $variant={status.variant}>{status.label}</StyledBadge>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        #{patient.id}
                    </span>
                </CardActions>
            </CardBody>
        </StyledCard>
    );
});

PatientCard.displayName = 'PatientCard';

export default PatientCard;
