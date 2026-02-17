import React, { createContext, useState, useContext } from 'react';

const UseSearch = createContext();

export const useSearch = () => {
    const context = useContext(UseSearch);
    if (!context) {
        throw new Error('useSearch must be used within SearchProvider');
    }
    return context;
};

export const SearchProvider = ({ children }) => {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <UseSearch.Provider value={{ searchQuery, setSearchQuery }}>
            {children}
        </UseSearch.Provider>
    );
};