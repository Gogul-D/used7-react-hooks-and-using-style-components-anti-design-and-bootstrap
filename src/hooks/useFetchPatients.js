// =============================================================================
// useFetchPatients – Custom Hook
// Demonstrates: useState, useEffect
// =============================================================================

import { useState, useEffect } from 'react';
import { fetchPatients } from '../services/api';

/**
 * Custom hook that fetches all patients on mount.
 *
 * useState  → manages `patients`, `loading`, and `error` state.
 * useEffect → triggers the fetch when the component mounts (empty dep array).
 */
const useFetchPatients = () => {
    // --- useState: manage patient data, loading flag, and error ---
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [total, setTotal] = useState(0);

    // --- useEffect: fetch data on component mount ---
    useEffect(() => {
        let cancelled = false; // avoid state updates after unmount

        const loadPatients = async () => {
            try {
                setLoading(true);
                const { patients: data, total: count } = await fetchPatients(100, 0);
                if (!cancelled) {
                    setPatients(data);
                    setTotal(count);
                }
            } catch (err) {
                if (!cancelled) setError(err.message);
            } finally {
                if (!cancelled) setLoading(false);
            }
        };

        loadPatients();

        // Cleanup – prevent memory leaks
        return () => {
            cancelled = true;
        };
    }, []);

    return { patients, loading, error, total };
};

export default useFetchPatients;
