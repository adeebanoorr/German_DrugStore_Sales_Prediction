import axios from 'axios';

const API_URL = 'http://localhost:8000';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getHealthInfo = () => api.get('/health');
export const getDatasetInfo = () => api.get('/dataset-info');
export const trainModels = () => api.post('/train');
export const getMetrics = () => api.get('/metrics');
export const compareModels = () => api.get('/compare-models');
export const getForecast = (storeId, days) => api.get(`/forecast?store_id=${storeId}&days=${days}`);
export const getStores = () => api.get('/stores');
export const getFeatureImportance = () => api.get('/feature-importance');

export default api;
