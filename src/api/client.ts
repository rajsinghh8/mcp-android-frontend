import axios from 'axios';
const apiClient=axios.create({baseURL:''});
apiClient.interceptors.request.use(config=>{const token=localStorage.getItem('auth_token');if(token) config.headers.Authorization=`Bearer ${token}`;return config});
apiClient.interceptors.response.use(r=>r,e=>Promise.reject(new Error(e?.response?.data?.message||'Request failed')));
export default apiClient;
