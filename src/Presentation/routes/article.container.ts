import { createArticleUseCase, deleteArticleUseCase, getArticleByIdUseCase, getArticlesUseCase, updateArticleUseCase } from "@/Application/UseCases";
import { prismaArticleRepository } from "@/Infraestructure/Repository";
import { articleController } from "../controller/article-controller";

// src/infraestructure/di/article.container.ts
export function articleContainer() {
  const repository = new prismaArticleRepository();

  const createUC  = new createArticleUseCase(repository);
  const getAllUC  = new getArticlesUseCase(repository);
  const getByIdUC = new getArticleByIdUseCase(repository);
  const updateUC  = new updateArticleUseCase(repository);
  const deleteUC  = new deleteArticleUseCase(repository);

  return new articleController(
    createUC,
    deleteUC,
    getByIdUC,
    getAllUC,
    updateUC
  );
}