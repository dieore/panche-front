import HTTPService from './HTTPService';

class CategoryService extends HTTPService {
    constructor() {
        super("categorias");
    }
};

export default new CategoryService()