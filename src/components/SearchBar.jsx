// =============================================================================
// SearchBar Component
// Demonstrates: useRef (auto-focus), useState (local input), debouncing
// =============================================================================

import React, { useRef, useState, useEffect, useCallback } from 'react';
import debounce from 'lodash.debounce';
import { usePatientContext } from '../context/PatientContext';
import { SearchWrapper } from '../styles/StyledComponents';

const SearchBar = () => {
    // --- useRef: focus the search input when the component mounts ---
    const inputRef = useRef(null);

    // --- useState: local controlled input value ---
    const [inputValue, setInputValue] = useState('');

    // Access shared context to update the global search term
    const { setSearchTerm } = usePatientContext();

    // --- useRef: auto-focus on mount ---
    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, []);

    // --- Debounced search: wait 300ms after the user stops typing ---
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const debouncedSearch = useCallback(
        debounce((term) => {
            setSearchTerm(term);
        }, 300),
        [setSearchTerm]
    );

    // Handle input change
    const handleChange = (e) => {
        const value = e.target.value;
        setInputValue(value);
        debouncedSearch(value);
    };

    // Cleanup debounce on unmount
    useEffect(() => {
        return () => {
            debouncedSearch.cancel();
        };
    }, [debouncedSearch]);

    return (
        <SearchWrapper>
            <span className="search-icon">🔍</span>
            <input
                ref={inputRef}
                type="text"
                placeholder="Search patients by name…"
                value={inputValue}
                onChange={handleChange}
                aria-label="Search patients"
            />
        </SearchWrapper>
    );
};

export default SearchBar;
