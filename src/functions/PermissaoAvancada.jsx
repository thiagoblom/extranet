
export const permissao = (path = null) => {
    // Verifica se o caminho foi fornecido
    if (!path) return null;

    // Recupera os dados do localStorage
    const p = localStorage.getItem('dados_usuario');
    if (!p) return null;

    try {
        const j = JSON.parse(p);
        const a = JSON.parse(j.funcoes);        

        // Divide o caminho em partes
        const keys = path.split('.');

        // Navega pelo JSON usando as partes do caminho
        let current = a;
        for (const key of keys) {
            if (current[key] === undefined) {
                return null; // Retorna null se o caminho não existir
            }
            current = current[key];
        }

        return current; // Retorna o valor encontrado
    } catch (error) {
        console.error('Erro ao processar permissões:', error);
        return null;
    }
};
