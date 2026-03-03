import type { articleRepository } from "@/Domain/Repository";

export class getArticleByIdUseCase{
     constructor(
            public readonly articleRepo: articleRepository
        ){}
    
        execute(id:number){
            return this.articleRepo.getArticleById(id);
        }
}