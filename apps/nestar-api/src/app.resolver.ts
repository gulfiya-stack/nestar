// import { Int, Query, Resolver } from '@nestjs/graphql';

// @Resolver()
// export class AppResolver {

//     @Query(() => String)
//     public sayHello(): string {
//         return "Welcome to GraphQL Server!";

//     }

//     @Query(() => Int)
//     public getAge(): number {
//         return 25;
//     }
// }

import { Resolver, Query, Int, Float } from "@nestjs/graphql";

@Resolver()
export class AppResolver {

    @Query(() => String)
    public getName(): string {
        return "Gulfiya";
    }
    @Query(() => String)
    public sayHello(): string {
        return "Welcome to GraphQL Server!";

    }
    @Query(() => Int)
    public getScore(): number {
        return 95;
    }

    @Query(() => Float)
    public getPrice(): number {
        return 19.99;
    }
    // 

    @Query(() => [String])
    public getSubjects(): string[] {
        return ["JavaScript", "TypeScript", "NestJS"];
    }
}