// 5차: json-server(3000) 대신 Spring Boot 백엔드(8080) 사용
export const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
export const API_URL = `${BACKEND_URL}/api`;