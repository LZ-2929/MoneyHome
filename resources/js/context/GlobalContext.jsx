import { createContext, useReducer, useEffect, useState } from "react";
import { Inertia } from '@inertiajs/inertia';
import { apiService } from '@/services/api'
import apiClient from '@/services/api';
import React from 'react';

export const GlobalContext = createContext();

const reducer = (state, action) => ({
    ...state,
    ...action.payload,
});

const initialState = {
    user: null,
    loading: true,
    error: null,
};

export const GlobalProvider = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, initialState);
    const [hasFetched, setHasFetched] = React.useState(false);

    // Fetch user on mount only if token exists
    useEffect(() => {
        if (hasFetched) return; // Prevent multiple fetches
        
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem('auth_token');
                if (!token) {
                    dispatch({ payload: { user: null, loading: false, error: null } });
                    setHasFetched(false);
                    return;
                }
                const response = await apiService.post('/user');
                const userData = response.data?.data || response.data;
                dispatch({ payload: { user: userData, loading: false, error: null } });
            } catch (err) {
                dispatch({ payload: { user: null, loading: false, error: err.message } });
                localStorage.removeItem('auth_token');
            } finally {
                setHasFetched(true);
            }
        };
        fetchUser();
    }, [hasFetched]);

    const setState = (payload) => dispatch({ payload });

    const logout = async () => {
        try {
            await apiClient.post('/logout');
        } catch (e) {
            // ignore server error and continue to clear client state
            // eslint-disable-next-line no-console
            console.warn('logout API error', e?.response || e);
        }
        localStorage.removeItem('auth_token');
        dispatch({ payload: { user: null } });
        Inertia.visit('/login');
    };

    return (
        <GlobalContext.Provider value={{ state, setState, logout }}>
            {children}
        </GlobalContext.Provider>
    );
};