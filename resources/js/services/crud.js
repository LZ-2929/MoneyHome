import apiClient from './api';

async function get(resource, params = {}) {
    const res = await apiClient.get(resource, { params });
    // Expect Laravel Resource collection shape: res.data = { data: [...], meta: {...} }
    const payload = res.data;
    const data = payload && payload.data ? payload.data : [];
    const meta = payload && payload.meta ? payload.meta : null;
    const summary = payload && payload.summary ? payload.summary : null;
    return { data, meta, summary  };
}

async function getById(resource, id) {
    const res = await apiClient.get(`${resource}/${id}`);
    // Expect res.data = { data: { ... } }
    const payload = res.data;
    return payload && payload.data ? payload.data : null;
}

async function create(resource, body) {
    const res = await apiClient.post(resource, body);
    const payload = res.data;
    return payload && payload.data ? payload.data : null;
}

async function createWithMedia(resource, body) {
    const res = await apiClient.post(resource, body, {
            headers: { 'Content-Type': null }
        });
    const payload = res.data;
    return payload && payload.data ? payload.data : null;
}

async function update(resource, id, body) {
    const res = await apiClient.put(`${resource}/${id}`, body);
    const payload = res.data;
    return payload && payload.data ? payload.data : null;
}

async function updateWithMedia(resource, id, body) {
    const res = await apiClient.put(`${resource}/${id}`, body, {
            headers: { 'Content-Type': null }
        });
    const payload = res.data;
    return payload && payload.data ? payload.data : null;
}

async function remove(resource, id) {
    const res = await apiClient.delete(`${resource}/${id}`);
    const payload = res.data;
    return payload && payload.data ? payload.data : null;
}

export default {
    get,
    getById,
    create,
    createWithMedia,
    update,
    updateWithMedia,
    remove,
};
