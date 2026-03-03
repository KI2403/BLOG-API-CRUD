import { createArticleUseCase, deleteArticleUseCase, getArticleByIdUseCase, getArticlesUseCase, updateArticleUseCase} 
from "@/Application/UseCases";

import type { Request, Response } from "express";


export class articleController{
    constructor(
        private readonly createArticleUC: createArticleUseCase,
        private readonly deleteArticleUC: deleteArticleUseCase,
        private readonly getArticleByIdUC: getArticleByIdUseCase,
        private readonly getArticlesUC: getArticlesUseCase,
        private readonly updateArticleUC: updateArticleUseCase,
    ){};

    create = async (req: Request, res:Response ) =>{
        
        try {
            const {title, content, author, tag} = req.body;
            
            const article = await this.createArticleUC.execute({
                title,content,author,tag,
                createdAt: new Date(),
                publishedAt: new Date(),
            });
           return  res.status(200).json({article})
        } catch (error) {
            console.error("PRISMA ERROR:", error);
            return res.status(400).json({ error: String(error) })
        }
    }

    getarticles = async(req: Request, res: Response) =>{
        try {
            const articles = await this.getArticlesUC.execute()
            return res.status(200).json({articles})
        } catch (error) {
            return res.status(400).json({error})
        }
    }

    getartbyid = async (req: Request, res: Response) =>{
        const id = Number(req.params.id)
        try {
            const article = await this.getArticleByIdUC.execute(id);
            if(!article) return res.status(404).json({ message: "Article does not exist" })
            return res.status(200).json({article})
        } catch (error) {
            return res.status(404).json({ message: "article does not exist" })
        }
    }

    updatearticles = async(req: Request, res: Response) =>{
        try {
            const id = Number(req.params.id);
            const updateArticle = await this.updateArticleUC.execute(id,req.body);
            return res.status(200).json({articleupdated: updateArticle})
        } catch (error) {
            return res.status(401).json({ message: "article has not updated" })
        }
    }

    deletearticles = async (req: Request, res: Response) =>{
        try {
            const id = Number(req.params.id);
            const artEliminated = await this.deleteArticleUC.execute(id);
            return res.status(200).json({article_eliminated: artEliminated});
        } catch (error) {
            return res.status(401).json({ message: "article has not updated" })
        }
    }




}