import axios from 'axios';
import HTTPService from './HTTPService';

class RegisterService extends HTTPService {
    constructor() {
        super("cajas");
    }
};

export default new RegisterService();