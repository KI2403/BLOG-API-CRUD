
export class articleEntity{

    constructor(
        
        public readonly title: string,
        public content: string,
        public readonly author: string,
        public  tag: string[],
        public readonly createdAt: Date,

        public readonly publishedAt?: Date,
        public updatedAt?: Date
    ){}


}