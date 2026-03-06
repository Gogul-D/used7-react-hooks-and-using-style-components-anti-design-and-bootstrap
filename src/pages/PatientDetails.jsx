// =============================================================================
// PatientDetails Page
// Demonstrates: useNavigate, useEffect, useState, useRef, useContext
// Uses: Ant Design Descriptions + Tag + Button, Styled Components detail card
// =============================================================================

import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Descriptions, Tag, Spin } from 'antd';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import { fetchPatientById } from '../services/api';
import { usePatientContext } from '../context/PatientContext';
import {
    DetailCard,
    PageHeader,
    AnimatedButton,
    Avatar,
    NoteCard,
} from '../styles/StyledComponents';
import styled from 'styled-components';

/* Styled-components: notes section */
const NoteInput = styled.textarea`
  width: 100%;
  min-height: 80px;
  padding: 12px 16px;
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 10px;
  color: var(--text-primary);
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  resize: vertical;
  transition: border-color 0.25s ease;

  &::placeholder {
    color: var(--text-secondary);
  }

  &:focus {
    outline: none;
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-glow);
  }
`;

const HeaderRow = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 24px;
`;

const BackButton = styled(AnimatedButton)`
  background: var(--bg-secondary);
  border: 1px solid var(--border);

  &:hover {
    background: var(--accent);
    border-color: var(--accent);
  }
`;

const SectionTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const PatientDetails = () => {
    const { id } = useParams();

    // --- useNavigate: go back to dashboard ---
    const navigate = useNavigate();

    // --- useState: patient detail, loading, error, and note input ---
    const [patient, setPatient] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [noteText, setNoteText] = useState('');

    // --- useContext: access notes from shared context ---
    const { notes, addNote } = usePatientContext();

    // --- useRef: auto-focus the note textarea when patient loads ---
    const noteRef = useRef(null);

    // --- useEffect: fetch patient details when `id` changes ---
    useEffect(() => {
        let cancelled = false;

        const loadPatient = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await fetchPatientById(id);
                if (!cancelled) setPatient(data);
            } catch (err) {
                if (!cancelled) setError(err.message);
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        loadPatient();
        return () => { cancelled = true; };
    }, [id]);

    // --- useEffect: focus the note input after patient loads ---
    useEffect(() => {
        if (patient && noteRef.current) {
            noteRef.current.focus();
        }
    }, [patient]);

    // Handle adding a new note
    const handleAddNote = () => {
        if (!noteText.trim()) return;
        addNote(Number(id), noteText.trim());
        setNoteText('');
        // Re-focus after adding
        if (noteRef.current) noteRef.current.focus();
    };

    // Patient-specific notes
    const patientNotes = notes[Number(id)] || [];

    // ---------- Render ----------

    if (loading) {
        return (
            <Container className="py-5 text-center">
                <Spin size="large" tip="Loading patient details…">
                    <div style={{ padding: 60 }} />
                </Spin>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="py-4">
                <Alert variant="danger">
                    <Alert.Heading>⚠️ Error loading patient</Alert.Heading>
                    <p>{error}</p>
                    <AnimatedButton onClick={() => navigate('/')}>← Back to Dashboard</AnimatedButton>
                </Alert>
            </Container>
        );
    }

    if (!patient) return null;

    // Derive health status
    const getStatus = (age) => {
        if (age < 30) return { label: 'Healthy', color: 'green' };
        if (age < 50) return { label: 'Regular Check-up', color: 'orange' };
        return { label: 'Priority Care', color: 'red' };
    };
    const status = getStatus(patient.age);

    return (
        <Container className="py-4">
            {/* Back button */}
            <BackButton onClick={() => navigate('/')} style={{ marginBottom: 24 }}>
                ← Back to Dashboard
            </BackButton>

            <Row className="g-4">
                {/* Left Column: Patient Info */}
                <Col lg={8}>
                    <DetailCard $p="32px">
                        <HeaderRow>
                            <Avatar src={patient.image} alt={patient.firstName} $size="80px" />
                            <div>
                                <PageHeader style={{ marginBottom: 0 }}>
                                    <h1>{patient.firstName} {patient.lastName}</h1>
                                    <p>Patient #{patient.id}</p>
                                </PageHeader>
                                <Tag color={status.color} style={{ marginTop: 8 }}>{status.label}</Tag>
                            </div>
                        </HeaderRow>

                        {/* Ant Design Descriptions for structured data display */}
                        <Descriptions
                            bordered
                            column={{ xs: 1, sm: 2, lg: 2 }}
                            size="small"
                            style={{
                                background: 'var(--bg-secondary)',
                                borderRadius: 10,
                            }}
                            labelStyle={{ color: 'var(--text-secondary)', background: 'var(--bg-secondary)', borderColor: 'var(--border)' }}
                            contentStyle={{ color: 'var(--text-primary)', background: 'var(--bg-card)', borderColor: 'var(--border)' }}
                        >
                            <Descriptions.Item label="Email">{patient.email}</Descriptions.Item>
                            <Descriptions.Item label="Phone">{patient.phone}</Descriptions.Item>
                            <Descriptions.Item label="Age">{patient.age}</Descriptions.Item>
                            <Descriptions.Item label="Gender">
                                <Tag color={patient.gender === 'male' ? 'blue' : 'magenta'}>
                                    {patient.gender}
                                </Tag>
                            </Descriptions.Item>
                            <Descriptions.Item label="Blood Group">
                                <Tag color="volcano">{patient.bloodGroup}</Tag>
                            </Descriptions.Item>
                            <Descriptions.Item label="Height">{patient.height} cm</Descriptions.Item>
                            <Descriptions.Item label="Weight">{patient.weight} kg</Descriptions.Item>
                            <Descriptions.Item label="Eye Color">{patient.eyeColor}</Descriptions.Item>
                            <Descriptions.Item label="University">{patient.university}</Descriptions.Item>
                            <Descriptions.Item label="Company">{patient.company?.name || 'N/A'}</Descriptions.Item>
                            <Descriptions.Item label="Address" span={2}>
                                {patient.address?.address}, {patient.address?.city}, {patient.address?.state} {patient.address?.postalCode}
                            </Descriptions.Item>
                        </Descriptions>
                    </DetailCard>
                </Col>

                {/* Right Column: Notes */}
                <Col lg={4}>
                    <DetailCard $p="24px">
                        <SectionTitle>📝 Patient Notes</SectionTitle>

                        {/* Note input – auto-focused via useRef */}
                        <NoteInput
                            ref={noteRef}
                            value={noteText}
                            onChange={(e) => setNoteText(e.target.value)}
                            placeholder="Add a clinical note…"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleAddNote();
                                }
                            }}
                        />

                        <AnimatedButton
                            onClick={handleAddNote}
                            disabled={!noteText.trim()}
                            style={{ width: '100%', marginTop: 12, marginBottom: 20 }}
                        >
                            + Add Note
                        </AnimatedButton>

                        {/* Render existing notes */}
                        {patientNotes.length === 0 ? (
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textAlign: 'center' }}>
                                No notes yet. Add one above.
                            </p>
                        ) : (
                            patientNotes.map((note, i) => (
                                <NoteCard key={i}>
                                    <div className="note-text">{note.text}</div>
                                    <div className="note-date">
                                        {new Date(note.date).toLocaleString()}
                                    </div>
                                </NoteCard>
                            ))
                        )}
                    </DetailCard>
                </Col>
            </Row>
        </Container>
    );
};

export default PatientDetails;
