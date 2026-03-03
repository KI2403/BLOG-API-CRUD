import type { Router } from "express";
import express from 'express'

interface options{
    port?:number,
    routes: Router
}
export class ServerApp{
    public readonly app = express();
    public readonly port: number;
    public readonly routes: Router;
    constructor(options:options){
        const {port = 3000, routes} = options;
        this.port   = port;
        this.routes = routes;
    }

    async Start(){
        this.app.use(express.json());
        this.app.use(express.urlencoded({extended:true}));
        this.app.use(this.routes);
        this.app.listen(this.port, ()=>{
            console.log(`Server running on port ${this.port}`)
        })
    }
}