// =============================================================================
// PatientList Component
// Demonstrates: useMemo (filtered list), useCallback (select handler), Ant Design Pagination
// =============================================================================

import React, { useMemo, useCallback, useState } from 'react';
import { Pagination, Empty } from 'antd';
import { Alert } from 'react-bootstrap';
import styled from 'styled-components';
import { usePatientContext } from '../context/PatientContext';
import PatientCard from './PatientCard';
import { SkeletonBar, GlassContainer } from '../styles/StyledComponents';

const PAGE_SIZE = 8;

/* Styled-components: list layout */
const ListGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(420px, 1fr));
  gap: 16px;
  margin-bottom: 32px;

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const PaginationWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 8px;

  .ant-pagination {
    .ant-pagination-item,
    .ant-pagination-prev,
    .ant-pagination-next {
      background: var(--bg-secondary);
      border-color: var(--border);
      a, button {
        color: var(--text-primary);
      }
    }
  }
`;

const SkeletonGrid = () => (
    <ListGrid>
        {Array.from({ length: PAGE_SIZE }).map((_, i) => (
            <GlassContainer key={i} $p="20px">
                <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                    <SkeletonBar $h="52px" $w="52px" style={{ borderRadius: '50%', flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                        <SkeletonBar $h="14px" $w="60%" style={{ marginBottom: 10 }} />
                        <SkeletonBar $h="12px" $w="80%" />
                    </div>
                </div>
            </GlassContainer>
        ))}
    </ListGrid>
);

const PatientList = () => {
    const { patients, loading, error, searchTerm } = usePatientContext();

    // --- useState: current page for client-side pagination ---
    const [currentPage, setCurrentPage] = useState(1);

    // --- useMemo: filter patients based on the search term ---
    // Only re-computes when `patients` or `searchTerm` change.
    const filteredPatients = useMemo(() => {
        if (!searchTerm.trim()) return patients;
        const term = searchTerm.toLowerCase();
        return patients.filter(
            (p) =>
                p.firstName.toLowerCase().includes(term) ||
                p.lastName.toLowerCase().includes(term) ||
                `${p.firstName} ${p.lastName}`.toLowerCase().includes(term)
        );
    }, [patients, searchTerm]);

    // Reset to page 1 whenever the filtered list changes
    React.useEffect(() => {
        setCurrentPage(1);
    }, [filteredPatients.length, searchTerm]);

    // Paginate the filtered list
    const paginatedPatients = useMemo(() => {
        const start = (currentPage - 1) * PAGE_SIZE;
        return filteredPatients.slice(start, start + PAGE_SIZE);
    }, [filteredPatients, currentPage]);

    // --- useCallback: memoized handler to prevent unnecessary re-renders ---
    const handleSelectPatient = useCallback((id) => {
        console.log('[Dashboard] Selected patient:', id);
    }, []);

    // Loading state
    if (loading) return <SkeletonGrid />;

    // Error state
    if (error) {
        return (
            <Alert variant="danger" className="mt-3">
                <Alert.Heading>⚠️ Failed to load patients</Alert.Heading>
                <p>{error}</p>
            </Alert>
        );
    }

    // Empty state
    if (filteredPatients.length === 0) {
        return (
            <GlassContainer style={{ textAlign: 'center', padding: 48 }}>
                <Empty
                    description={
                        <span style={{ color: 'var(--text-secondary)' }}>
                            {searchTerm ? `No patients matching "${searchTerm}"` : 'No patients found'}
                        </span>
                    }
                />
            </GlassContainer>
        );
    }

    return (
        <>
            <ListGrid>
                {paginatedPatients.map((patient, index) => (
                    <PatientCard
                        key={patient.id}
                        patient={patient}
                        index={index}
                        onSelect={handleSelectPatient}
                    />
                ))}
            </ListGrid>

            {/* Ant Design Pagination */}
            {filteredPatients.length > PAGE_SIZE && (
                <PaginationWrapper>
                    <Pagination
                        current={currentPage}
                        pageSize={PAGE_SIZE}
                        total={filteredPatients.length}
                        onChange={(page) => setCurrentPage(page)}
                        showSizeChanger={false}
                        showTotal={(total, range) =>
                            `${range[0]}-${range[1]} of ${total} patients`
                        }
                    />
                </PaginationWrapper>
            )}
        </>
    );
};

export default PatientList;
