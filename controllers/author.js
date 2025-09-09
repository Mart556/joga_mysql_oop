import Author from "../models/author.js";

class AuthorController extends Author {
    constructor() {
        super();

        this.authors = [];
    }

    findAuthorById(id) {
        return this.findAuthorById('id', id);
    }

    findAllAuthors() {
        console.log('getAllAuthors called');
        return this.getAllAuthors();
    }
}

export default new AuthorController;