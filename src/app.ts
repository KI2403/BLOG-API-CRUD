import { AppRouter } from "./Presentation/routes";
import { ServerApp } from "./Presentation/serverApp";


(async()=>await main())()

async function main() {
    const server = new ServerApp({
        port: 4000,
        routes: AppRouter.routes
    });
    server.Start()
}