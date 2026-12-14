export interface authData {
    id:number,
    sub:number,
    email: string;
    password: string;
    name:string,
    role: 'BUYER' | 'SELLER';
}