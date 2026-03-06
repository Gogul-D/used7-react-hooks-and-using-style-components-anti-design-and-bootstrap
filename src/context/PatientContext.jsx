// =============================================================================
// PatientContext
// Demonstrates: useContext (createContext + Provider + custom consumer hook)
// =============================================================================

import React, { createContext, useContext, useState, useCallback } from 'react';
import useFetchPatients from '../hooks/useFetchPatients';

// 1. Create the context
const PatientContext = createContext(null);

/**
 * PatientProvider
 * Wraps the application tree and exposes patient data, search state,
 * and notes state to any consumer via usePatientContext().
 */
export const PatientProvider = ({ children }) => {
    // Pull data from the custom hook
    const { patients, loading, error, total } = useFetchPatients();

    // --- useState: search term ---
    const [searchTerm, setSearchTerm] = useState('');

    // --- useState: patient notes (keyed by patient ID) ---
    const [notes, setNotes] = useState({});

    // --- useCallback: add a note for a given patient ---
    const addNote = useCallback((patientId, note) => {
        setNotes((prev) => ({
            ...prev,
            [patientId]: [...(prev[patientId] || []), { text: note, date: new Date().toISOString() }],
        }));
    }, []);

    const value = {
        patients,
        loading,
        error,
        total,
        searchTerm,
        setSearchTerm,
        notes,
        addNote,
    };

    return (
        <PatientContext.Provider value={value}>
            {children}
        </PatientContext.Provider>
    );
};

/**
 * usePatientContext – convenience consumer hook.
 * Any component can call usePatientContext() to access shared state.
 */
export const usePatientContext = () => {
    const ctx = useContext(PatientContext);
    if (!ctx) throw new Error('usePatientContext must be used within PatientProvider');
    return ctx;
};

export default PatientContext;
