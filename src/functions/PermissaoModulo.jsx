import ApiService from "../api/ApiService";

const PermissaoModulo = async (id_modulo, path = null) => {
    const apiService = new ApiService();
    
    const r = await apiService.get(`modulo/${id_modulo}`);

    console.log(r);
};

export default PermissaoModulo;