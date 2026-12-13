import { Query, Mutation, Resolver, Args } from '@nestjs/graphql';
import { MemberService } from './member.service';
import { LoginInput, MemberInput } from '../../libs/dto/member.input';
import { InternalServerErrorException, UsePipes, ValidationPipe } from '@nestjs/common';
import { Member } from '../../libs/dto/member';

@Resolver()
export class MemberResolver {
    constructor(private readonly memberService: MemberService) { }

    @Mutation(() => Member)
    public async signup(@Args('input') input: MemberInput): Promise<Member> {
        try {
            console.log('Mutation: signup');
            console.log('input: ', input);
            return this.memberService.signup(input);
        }
        catch (err) {
            console.log("Error. signup: ", err);
            throw new InternalServerErrorException(err);
        }
    }

    @Mutation(() => Member)
    public async login(@Args('input') input: LoginInput): Promise<Member> {
        try {
            console.log("Mutation: login");
            return this.memberService.login(input);
        }
        catch (err) {
            console.log("Error, login: ", err);
            throw new InternalServerErrorException(err);
        }

    }
    /** Authenticated (USER, AGENT, ADMIN) */
    @Mutation(() => String)
    public async updateMember(): Promise<string> {
        console.log("Mutation: updateMember");
        return this.memberService.updateMember();
    }

    @Query(() => String)
    public async getMember(): Promise<string> {
        console.log("Query: getMember");
        return this.memberService.getMember();
    }

    /** AUTHORIZATION - ADMIN */

    @Query(() => String)
    public async getAllMembersByAdmin(): Promise<string> {
        console.log("Query, getAllMembersByAdmin");
        return this.memberService.getAllMembersByAdmin();
    }

    @Mutation(() => String)
    public async updateMemberByAdmin(): Promise<string> {
        console.log("Mutation: updateMemberByAdmin");
        return this.memberService.updateMemberByAdmin();
    }


}


