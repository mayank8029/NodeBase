import { PrismaClient } from '@/generated/prisma'


let globalThisForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined ;
}


let prisma = globalThisForPrisma.prisma || new PrismaClient() ; 


if(process.env.NODE_ENV!=='production'){
    globalThisForPrisma.prisma = prisma ;
}


export default prisma ;
