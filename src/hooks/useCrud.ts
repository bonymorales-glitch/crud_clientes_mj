import { useLayoutEffect, useState, useRef, useCallback, useMemo } from "react";
import type { OptionsCrud } from "../type/useCrud.interface";

type Id = string;

export function useCrud <T extends {id: Id}, C=Partial<T>, U=Partial<T>> ({
    fetchAll, createOne, updateOne, removeOne,
    }: OptionsCrud <T, C, U >)  {
  
    const [items, setItems]= useState<T[]>([]);
    const [loading, setLoading]= useState(false);
    const [error, setError]= useState<string | null>(null);

    const firstLoadAt= useRef <number | null>(null);

    useLayoutEffect(()=>{
        if (firstLoadAt.current === null) {
            firstLoadAt.current = performance.now();
        }
    },[]); 

    //READ
    
    const list = useCallback (async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await fetchAll();
            setItems(data);
        } catch (error) {
            setError('No se pudo accesar a la informacion');
            console.error(error);
        } finally {
            setLoading(false);
        }
    },[fetchAll]);

    //CREATE

    const create = useCallback(
        async (payload: C)=> {
            try {
                setLoading(true);
                setError(null);
                const created = await createOne(payload);
                setItems((prev)=>[...prev, created]);
                return created;
            } catch (error) {
                setError('No se pudo crear el registro');
                console.error(false);
            } finally {
                setLoading(false);
            }
    },[createOne]);

    //DELETE

    const remove = useCallback(async (id: Id)=> {
            try {
                setLoading(true);
                setError(null);
                await removeOne(id);
                setItems((prev) => prev.filter((item) => item.id !== id));
            } catch (error) {
                setError('No se pudo eliminar el registro');
                console.error(error);
            } finally {
                setLoading(false);
           }
    },[removeOne]);

    //UPDATE
    
    const update = useCallback( async (id: Id, payload: U)=>{
          try {
            setLoading(true);
            setError(null);
            const updated = await updateOne (id, payload);
            setItems((prev) => prev.map((item) => (item.id === id ? updated : item)),);
            return update;
          } catch (error) {
             setError('No se pudo actualizar el registro');
             console.log(error);
          } finally {
             setLoading(false);
          }
    },[updateOne]);

    const count = useMemo(()=> items.length, [items]);

    return{ items, count, loading, error, list, create, remove, update} as const;

}
