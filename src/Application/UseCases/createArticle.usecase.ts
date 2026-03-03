import type { articleEntity } from "@/Domain/Entitities";
import type { articleRepository } from "@/Domain/Repository";

export class createArticleUseCase{
    constructor(
        private articleRepo: articleRepository
    ){
        
    }

    execute = async(data: articleEntity) => {
        const existTitle = await this.articleRepo.getArticleByTitle(data.title);
        if(existTitle) throw new Error('Title already exists.');
        
        return await this.articleRepo.createArticle(data)
    }
}