
import { Router } from "express"
import { articleContainer } from "./article.container";


export class AppRouter {
    static get routes(): Router {
        const router = Router();
        
        const controller = articleContainer();
        
        router.get('/', controller.getarticles);
        router.get('/:id', controller.getartbyid);
        router.post('/', controller.create);
        router.put('/:id', controller.updatearticles);
        router.delete('/:id',controller.deletearticles);

        return router;
    }
}