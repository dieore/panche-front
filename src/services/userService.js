import HTTPService from './HTTPService';

class UserService extends HTTPService {
    constructor() {
        super("users");
    }
}

export default new UserService();