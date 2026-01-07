import HTTPService from './HTTPService';

class PromoService extends HTTPService {
    constructor() {
        super("promociones");
    }
};

export default new PromoService();