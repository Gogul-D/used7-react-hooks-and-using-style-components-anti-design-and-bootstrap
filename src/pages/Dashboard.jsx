// =============================================================================
// Dashboard Page
// Demonstrates: useContext (via usePatientContext), Bootstrap Container/Row layout
// =============================================================================

import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { usePatientContext } from '../context/PatientContext';
import SearchBar from '../components/SearchBar';
import PatientList from '../components/PatientList';
import { PageHeader, StatsCard } from '../styles/StyledComponents';

const Dashboard = () => {
    // --- useContext: consume shared patient state ---
    const { patients, loading, searchTerm } = usePatientContext();

    return (
        <Container className="py-4">
            {/* Bootstrap Row/Col grid for stats */}
            <Row className="mb-4">
                <Col>
                    <PageHeader>
                        <h1>Patient Dashboard</h1>
                        <p>Monitor and manage patient records in real-time</p>
                    </PageHeader>
                </Col>
            </Row>

            {/* Stats Row – Bootstrap grid */}
            {!loading && (
                <Row className="g-3 mb-4">
                    <Col xs={6} md={3}>
                        <StatsCard>
                            <div className="stats-value">{patients.length}</div>
                            <div className="stats-label">Total Patients</div>
                        </StatsCard>
                    </Col>
                    <Col xs={6} md={3}>
                        <StatsCard>
                            <div className="stats-value">
                                {patients.filter((p) => p.age < 30).length}
                            </div>
                            <div className="stats-label">Healthy</div>
                        </StatsCard>
                    </Col>
                    <Col xs={6} md={3}>
                        <StatsCard>
                            <div className="stats-value">
                                {patients.filter((p) => p.age >= 30 && p.age < 50).length}
                            </div>
                            <div className="stats-label">Regular</div>
                        </StatsCard>
                    </Col>
                    <Col xs={6} md={3}>
                        <StatsCard>
                            <div className="stats-value">
                                {patients.filter((p) => p.age >= 50).length}
                            </div>
                            <div className="stats-label">Priority</div>
                        </StatsCard>
                    </Col>
                </Row>
            )}

            {/* Search Bar */}
            <Row className="mb-4">
                <Col md={6}>
                    <SearchBar />
                </Col>
                <Col md={6} className="d-flex align-items-center justify-content-end">
                    {searchTerm && (
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                            Searching for "<strong style={{ color: 'var(--accent-light)' }}>{searchTerm}</strong>"
                        </span>
                    )}
                </Col>
            </Row>

            {/* Patient List */}
            <PatientList />
        </Container>
    );
};

export default Dashboard;
