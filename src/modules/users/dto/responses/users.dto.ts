import {ROLE} from '../../enums/role.enum.js';

export class UserDto{
    id: number;
    name: string;
    email: string;
    role: ROLE;
}