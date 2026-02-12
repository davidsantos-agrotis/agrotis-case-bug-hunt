import axios from 'axios';

const api = axios.create({
    baseURL: 'https://698e1678aded595c25310a5b.mockapi.io',
});

export default api;
