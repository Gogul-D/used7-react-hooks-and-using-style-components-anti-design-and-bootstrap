// =============================================================================
// API Service Layer
// Centralised data-fetching functions with error handling.
// =============================================================================

const BASE_URL = 'https://dummyjson.com/users';

/**
 * Fetch all patients (users) from the API.
 * @param {number} limit  – number of records (default 30)
 * @param {number} skip   – offset for pagination
 * @returns {Promise<{patients: Array, total: number}>}
 */
export const fetchPatients = async (limit = 30, skip = 0) => {
    try {
        const response = await fetch(`${BASE_URL}?limit=${limit}&skip=${skip}`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        return { patients: data.users, total: data.total };
    } catch (error) {
        console.error('[API] fetchPatients failed:', error);
        throw error;
    }
};

/**
 * Fetch a single patient by ID.
 * @param {number|string} id
 * @returns {Promise<Object>}
 */
export const fetchPatientById = async (id) => {
    try {
        const response = await fetch(`${BASE_URL}/${id}`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error(`[API] fetchPatientById(${id}) failed:`, error);
        throw error;
    }
};
