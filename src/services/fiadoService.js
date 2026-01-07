import HTTPService from './HTTPService';

class FiadoService extends HTTPService {
    constructor() {
        super("fiados");
    }
};

export default new FiadoService();