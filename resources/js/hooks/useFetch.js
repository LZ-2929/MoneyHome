import { useState, useCallback } from 'react';

export function useFetch(fetchFunction) {
    if (!fetchFunction || typeof fetchFunction !== 'function') {
        // Provide clearer runtime error earlier to help debugging service imports
        // Do not throw here to avoid breaking render — return a disabled execute that rejects.
        const execute = async () => {
            const msg = 'useFetch: fetchFunction is not a function — check the service import/export';
            // eslint-disable-next-line no-console
            console.error(msg, fetchFunction);
            return Promise.reject(new TypeError(msg));
        };
        return { data: null, meta: null, loading: false, error: 'fetchFunction is not a function', execute };
    }
    const [data, setData] = useState(null);
    const [meta, setMeta] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const execute = useCallback(async (...args) => {
        setLoading(true);
        setError(null);
        try {
            const result = await fetchFunction(...args);
            // Support: axios response (result.data), mockService ({status, data: ...})
            // If the fetchFunction returns an axios Response, axios puts server payload in result.data
            // Some mock services return { status, data } directly. Normalize both.
            const axiosPayload = result?.data;
            const payload = axiosPayload ?? result;

            // payload may be: { data: [...], meta: {...} } or raw array/object
            const extractedData = payload?.data ?? payload;
            const extractedMeta = result?.meta ?? null;

            setData(extractedData);
            setMeta(extractedMeta);

            return { data: extractedData, meta: extractedMeta };
        } catch (err) {
            setError(err.message || 'An error occurred');
            throw err;
        } finally {
            setLoading(false);
        }
    }, [fetchFunction]);

    return { data, meta, loading, error, execute };
}
