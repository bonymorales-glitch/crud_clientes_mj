import {http} from '../lib/http'
import type {Cliente, ClienteCreateInput, ClienteUpdateInput} from '../type/cliente.interface';
const PATH = '/clientes';

export const ClienteService ={
    async getAll(): Promise <Cliente[]>{
        const {data} = await http.get<Cliente[]>(PATH);
        return data;
    },

    async create(payload: |ClienteCreateInput): Promise<Cliente>{
        const {data} = await http.post<Cliente>(PATH, payload);
        return data;
    },

    async remove(id: string): Promise<void>{
        await http.delete(`${PATH}/${id}`);
    },

    async update(id: string, payload: ClienteUpdateInput): Promise<Cliente>{
        const {data} = await http.put<Cliente>(`${PATH}/${id}`, payload);
        return data;
    }

};