import HTTPService from './HTTPService';

class SaleService extends HTTPService {
    constructor() {
        super("ventas");
    }
}

export default new SaleService();