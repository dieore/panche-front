import HTTPService from './HTTPService';

class OutcomeService extends HTTPService {
    constructor() {
        super("egresos");
    }
};

export default new OutcomeService();