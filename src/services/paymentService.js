import HTTPService from './HTTPService';

class PaymentService extends HTTPService {
    constructor() {
        super("pagos");
    }
};

export default new PaymentService();