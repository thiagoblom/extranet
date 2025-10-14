import axios from 'axios';

class ApiService {
    constructor(redirect = true, contentType='application/json') {
        this.defaultRedirect = redirect; // Valor padrão de redirect ao instanciar a classe
        this.api = axios.create({
            baseURL: `${process.env.REACT_APP_API_URL}`,
            headers: {
                'Content-Type': contentType,
                'Accept': 'application/json',
                'Authorization': 'Bearer ' + localStorage.getItem('token')
            }
        });
        
        // Adicionando o interceptor
        this.api.interceptors.response.use(
            response => response,
            error => {
                // Aqui, checamos se o redirect está habilitado para essa requisição
                const shouldRedirect = error.config.redirect ?? this.defaultRedirect;

                if (error.response && error.response.status === 401 && shouldRedirect) {
                    window.location.href = '/login';
                }

                return Promise.reject(error);
            }
        );
    }

    setAuthToken(token) {
        if (token) {
            this.api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } else {
            delete this.api.defaults.headers.common['Authorization'];
        }
    }

    // Método GET com possibilidade de passar o redirect
    async get(endpoint, params = {}, redirect = null) {
        try {
            const response = await this.api.get(endpoint, {
                params,
                redirect: redirect !== null ? redirect : this.defaultRedirect // Define o redirect
            });
            if (this.setErrorMessage) {
                this.setErrorMessage('');
            }
            return {
                status_code: response.status,
                data: response.data.data || response.data,                
                success: true
            };
        } catch (error) {
            if (this.setErrorMessage) {
                this.setErrorMessage(error.response?.data?.message || (error.message + ` [${endpoint}]`));
            }
            return {
                status_code: error?.response?.status || '500',
                message: error.response?.data?.message || error?.message,
                success: false
            };
        }
    }

    async blob(endpoint, params = {}, redirect = null) {
        try {
            const response = await this.api.get(endpoint, {
                responseType: 'blob',
                params,
                redirect: redirect !== null ? redirect : this.defaultRedirect // Define o redirect
            });
            if (this.setErrorMessage) {
                this.setErrorMessage('');
            }
            return {
                status_code: response.status,
                data: response.data,
                success: true
            };
        } catch (error) {
            if (this.setErrorMessage) {
                this.setErrorMessage(error.response?.data?.message || (error.message + ` [${endpoint}]`));
            }
            return {
                status_code: error?.response?.status || '500',
                message: error.response?.data?.message || error?.message,
                success: false
            };
        }
    }

    async putBlob(endpoint, params = {}, redirect = null) {
        try {
            const response = await this.api.put(endpoint, params, {
                responseType: 'blob',                
                redirect: redirect !== null ? redirect : this.defaultRedirect // Define o redirect
            });
            if (this.setErrorMessage) {
                this.setErrorMessage('');
            }
            console.log(endpoint);
            return {
                status_code: response.status,
                data: response.data,
                success: true
            };
        } catch (error) {
            if (this.setErrorMessage) {
                this.setErrorMessage(error.response?.data?.message || (error.message + ` [${endpoint}]`));
            }
            return {
                status_code: error?.response?.status || '500',
                message: error.response?.data?.message || error?.message,
                success: false
            };
        }
    }

    // Método POST com possibilidade de passar o redirect
    async post(endpoint, data, redirect = null) {
        try {
            const response = await this.api.post(endpoint, data, {
                redirect: redirect !== null ? redirect : this.defaultRedirect // Define o redirect
            });
            if (this.setErrorMessage) {
                this.setErrorMessage('');
            }
            return {
                status_code: response.status,
                data: response.data,
                success: true
            };
        } catch (error) {
            if (this.setErrorMessage) {
                this.setErrorMessage(error.response.data?.message || (error.message + ` [${endpoint}]`));
            }
            return {
                status_code: error?.response?.status || '500',
                message: error.response?.data?.message || error?.message,
                success: false
            };
        }
    }

    // Método PUT com possibilidade de passar o redirect
    async put(endpoint, data, redirect = null) {
        try {
            const response = await this.api.put(endpoint, data, {
                redirect: redirect !== null ? redirect : this.defaultRedirect // Define o redirect
            });
            if (this.setErrorMessage) {
                this.setErrorMessage('');
            }
            return {
                status_code: response.status,                
                data: response.data,
                success: true
            };
        } catch (error) {
            if (this.setErrorMessage) {
                this.setErrorMessage(error.response.data?.message || (error.message + ` [${endpoint}]`));
            }
            return {
                status_code: error?.response?.status || '500',
                data: error.response?.data?.message || error?.message,
                message: error.response?.data?.message || error?.message,
                success: false
            };
        }
    }

    // Método DELETE com possibilidade de passar o redirect
    async delete(endpoint, params = {}, redirect = null) {
        try {
            const response = await this.api.delete(endpoint, {
                params,
                redirect: redirect !== null ? redirect : this.defaultRedirect // Define o redirect
            });
            if (this.setErrorMessage) {
                this.setErrorMessage('');
            }
            return {
                status_code: response.status,
                data: response.data.data,
                message: response.message,
                success: true
            };
        } catch (error) {
            if (this.setErrorMessage) {
                this.setErrorMessage(error.response.data?.message || (error.message + ` [${endpoint}]`));
            }
            return {
                status_code: error?.response?.status || '500',
                message: error.response?.data?.message || error?.message,            
                success: false
            };
        }
    }
}

export default ApiService;
