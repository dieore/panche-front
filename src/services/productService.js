import axios from 'axios';
import HTTPService from './HTTPService';

class ProductService extends HTTPService {
    constructor() {
        super("productos");
    }
};

export default new ProductService();