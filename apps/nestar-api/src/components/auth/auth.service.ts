import { Injectable } from '@nestjs/common';
import * as bcrypt from "bcryptjs";
import { Member } from '../../libs/dto/member/member';
import { JwtService } from '@nestjs/jwt';
import { shapeIntoMongoObjectId } from '../../libs/config';
import { Types } from 'mongoose';

@Injectable()
export class AuthService {
    constructor(private jwtService: JwtService) { }
    public async hashPassword(memberPassword: string): Promise<string> {
        const salt = await bcrypt.genSalt();
        return await bcrypt.hash(memberPassword, salt);
    }

    public async comparePasswords(password: string, hashedPassword: string): Promise<boolean> {
        return await bcrypt.compare(password, hashedPassword);
    }

    public async createToken(member: Member): Promise<string> {
        console.log("member: ", member);
        const payload: Record<string, any> = {};
        Object.keys(member["_doc"] ? member["_doc"] : member).map((ele) => {
            payload[`${ele}`] = member[`${ele}`];
        });
        delete payload.memberPassword;

        return await this.jwtService.signAsync(payload);
    }

    public async verifyToken(token: string): Promise<Member> {
        const member = await this.jwtService.verifyAsync(token);
        // member._id = shapeIntoMongoObjectId(member._id);
        console.log("Verify token memberID: ", member._id);
        console.log(typeof member._id);
        console.log(member._id instanceof Types.ObjectId);
        return member;
    }
}
