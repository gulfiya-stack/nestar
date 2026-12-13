import { Query, Mutation, Resolver, Args } from '@nestjs/graphql';
import { MemberService } from './member.service';
import { LoginInput, MemberInput } from '../../libs/dto/member.input';
import { InternalServerErrorException, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { Member } from '../../libs/dto/member';
import { AuthGuard } from '../auth/guards/auth.guard';
import { AuthMember } from '../auth/decorators/authMember.decorator';
import { ObjectId } from 'mongoose';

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
    @UseGuards(AuthGuard)
    @Mutation(() => String)
    public async updateMember(@AuthMember("_id") memberId: ObjectId): Promise<string> {
        console.log("Mutation: updateMember");
        // console.log(typeof memberId);
        console.log("member   ID: ", memberId);
        // console.log("authMember: ", authMember)
        return this.memberService.updateMember();
    }

    @UseGuards(AuthGuard)
    @Query(() => String)
    public async checkAuth(@AuthMember("memberNick") memberNick: string): Promise<string> {
        console.log("Query: checkAuth");
        // console.log(typeof memberId);
        console.log("member   NICK: ", memberNick);
        // console.log("authMember: ", authMember)
        return `Hi, ${memberNick}`;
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


