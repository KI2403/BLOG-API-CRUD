import type { articleRepository } from "@/Domain/Repository";

export class deleteArticleUseCase{
     constructor(
            public readonly articleRepo: articleRepository
        ){}
    
        async execute(id:number){
            const existeArticle = await this.articleRepo.getArticleById(id);
            if(!existeArticle) throw new Error('article does not exist');
            return await this.articleRepo.deleteArticle(id); 
        }
}