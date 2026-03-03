import type { articleRepository } from "@/Domain/Repository";

export class getArticlesUseCase{
     constructor(
            public readonly articleRepo: articleRepository
        ){}
    
        async execute(){
            return await this.articleRepo.getArticles();
        }
}