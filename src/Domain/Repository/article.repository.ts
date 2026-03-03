import type { Prisma } from "@/generated/prisma/browser";
import type { articleEntity } from "../Entitities";



export interface articleRepository{
    createArticle(data: articleEntity):Promise<articleEntity> ;
    getArticles():Promise<articleEntity[] | []>
    getArticleById(id: number):Promise<articleEntity | null>;
    getArticleByTitle(title: string):Promise<articleEntity | null>;
    updateArticle(id: number, data:  Prisma.ArticleUpdateInput):Promise<articleEntity>;
    deleteArticle(id: number):Promise<articleEntity>
}


