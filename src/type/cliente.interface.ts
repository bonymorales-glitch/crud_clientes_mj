export interface Cliente{
        id: string;
        first_name: string;
        last_name: string;
        birthday: string;
        email: string;
        password: string;
        foto: string;
}

export type ClienteCreateInput = Omit<Cliente, 'id'>;
export type ClienteUpdateInput = ClienteCreateInput;
