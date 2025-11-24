import z from "zod" 

export const clienteSchema = z.object({

    first_name: z.string().min(2,"Nombre Requerido"),
    last_name: z.string().min(2,"Apellido Requerido"),
    birthday: z.string().min(2,"dia/mes/ano"),
    email: z.string().min(2,"Email Requerido"),
    password: z.string().min(6,"Password Importante"),
    foto: z.string().min(2),

});

export type FormValues = z.infer<typeof clienteSchema>;
export type ClienteFormValues = Omit<FormValues, 'birthday'> & {
    birthday : Date;
};

export type ClienteFormDefaultValue = Partial<{
    first_name: string;
    last_name: string;
    birthday: string | Date;
    email: string;
    password: string;
    foto: string;
}>
