export interface ITodo {
    title: string;
    user: IUser | string; 
}

export interface IUser {
    login: string;
    firstName: string;
    lastName: string;
    todos?: ITodo[]; 
}
