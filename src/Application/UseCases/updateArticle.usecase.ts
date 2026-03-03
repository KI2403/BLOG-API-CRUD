import type { articleEntity } from "@/Domain/Entitities";
import type { articleRepository } from "@/Domain/Repository";

export class updateArticleUseCase{
     constructor(
            public readonly articleRepo: articleRepository
        ){}
    
        async execute(id:number, data:Partial<articleEntity>){
            const existArticle = await this.articleRepo.getArticleById(id);
            if(!existArticle) throw new Error('Article does not exist');

            return await this.articleRepo.updateArticle(id,data) 
        }
}