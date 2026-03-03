import { articleEntity } from "@/Domain/Entitities";
import type { articleRepository } from "@/Domain/Repository";
import type { Prisma } from "@/generated/prisma/browser";
import { prisma } from "@/lib/prisma";


export class prismaArticleRepository implements articleRepository{


    async createArticle(data: articleEntity){
        
        const newArticle = await prisma.article.create( { data:{
            title: data.title,
            author: data.author,
            content: data.content,
            tag: data.tag,
            publishedAt: new Date(),
        } } );
        return newArticle;
    }
    async getArticles(): Promise<articleEntity[] | []>{
        const articles = await prisma.article.findMany();
        if(!articles) return [];
        return articles
    }
    async getArticleById(id:number): Promise<articleEntity | null>{
        const article = await prisma.article.findUnique({where:{ id}});
        if(!article) return null;
        return article
    }
    async getArticleByTitle(title: string): Promise<articleEntity | null>{
        const article = await prisma.article.findUnique({where:{ title}});
        if(!article) return null;
        return article
    }
    async updateArticle(id:number, data: Prisma.ArticleUpdateInput ):Promise<articleEntity>{
        const article = await prisma.article.update({where:{id}, data})
        return article
    }

    async deleteArticle (id:number){
        return await prisma.article.delete({where:{id}});
    }



}