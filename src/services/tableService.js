import HTTPService from './HTTPService';

class MesasService extends HTTPService {
    constructor() {
        super("mesas");
    }
}

export default new MesasService();