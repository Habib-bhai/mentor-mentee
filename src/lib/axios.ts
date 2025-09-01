import axios from 'axios';

const instance = axios.create({
 baseURL: 'https://mentor-matches-production-b95da1a348d7.herokuapp.com',
//  baseURL: 'http://localhost:3333',
});

instance.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default instance;
