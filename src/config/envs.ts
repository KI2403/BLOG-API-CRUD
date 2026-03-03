import 'dotenv/config'
import env from 'env-var'

export const envs = {
    POSTGRES_URL        : env.get('POSTGRES_URL').asString(),
    POSTGRES_USER       : env.get('POSTGRES_USER').asString(),
    POSTGRES_DB         : env.get('POSTGRES_DB').asString(),
    POSTGRES_PASSWORD   : env.get('POSTGRES_PASSWORD').asString(),
    
}