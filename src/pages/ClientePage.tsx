import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { useCrud } from "../hooks/useCrud"
import { ClienteService } from "../services/cliente.service";
import type { Cliente, ClienteCreateInput, ClienteUpdateInput } from "../type/cliente.interface";
import type { ClienteFormValues } from "../schemas/cliente.schema";
import { Modal } from "../component/ui/Modal";
import ClienteForm from "../component/ClienteForm";
import { ClienteCard } from "../component/ClienteCard";




const ClientePage = () => {
  const {items: clientes, loading, error, count, list: getClientes, create, update, remove} = useCrud<Cliente, ClienteCreateInput, ClienteUpdateInput>({
    fetchAll: ClienteService.getAll, 
    createOne: ClienteService.create, 
    updateOne: ClienteService.update, 
    removeOne: ClienteService.remove,
  });
  
  useEffect(()=>{
    getClientes();
  },[getClientes]);

  const [query, setQuery]= useState<string>('');
  const queryCliente= useDeferredValue(query);
  
  const filteredClientes = useMemo(()=>{
    if (!clientes) return [];
    return clientes.filter ((cliente)=> `${cliente.first_name} ${cliente.email}`.toLocaleLowerCase().includes(queryCliente))
  },[queryCliente, clientes])

  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'create' | 'edit'>('create');
  const [editing, setEditing] = useState<Cliente | null>(null);
  const onCreate = () => {
    setMode('create');
    setEditing(null);
    setOpen(true);
  };
  
  const onEdit = (cliente: Cliente) => {
    setMode('edit');
    setEditing(cliente);
    setOpen(true);
  };

   async function handleSubmit(values: ClienteFormValues) {
    try {
      // backend acepta fecha coercion; mandamos YYYY-MM-DD por claridad
      const birthday =
        values.birthday instanceof Date
          ? values.birthday.toISOString().slice(0, 10)
          : String(values.birthday);
      const payload = { ...values, birthday };
      if (mode === 'create') {
        await create(payload);
      } else if (editing) {
        await update(editing.id, payload);
      }
      setOpen(false);
    } catch (error) {
      console.error('Error al guardar usuario:', error);
    }
  }

  async function handleDelete (id : string) {
        if (confirm('Eliminar Usuario?')){
            await remove(id);
        }
  }
    return (
    <section className="space-y-4">
      {error && (
        <aside
          className="bg-red-600 text-white px-3 py-2 rounded flex items-center justify-between"
          role="alert"
        >
          <span>{error}</span>
          <button
            onClick={() => window.location.reload()}
            className="ml-2 px-2 py-1 bg-red-700 rounded text-sm hover:bg-red-800"
          >
            Recargar
          </button>
        </aside>
      )}
      <nav className="flex flex-col sm:flex-row gap-3 items-center sm:items-center justify-end">
        <div> 
          <button
            onClick={onCreate}
            className="justify-end px-3 py-2 rounded bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
          >
            Crear Nuevo Usuario
          </button>
        </div>
       </nav>
       <nav className="flex justify-center"> 
        <div className="flex flex-col gap-2 w-64">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar..."
            className="w-64 border rounded px-3 py-2"
          />
         </div>
         
      </nav>
      <h2 className="font-semibold ml-4">Total Clientes: {count}</h2>
      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-16 bg-slate-200 dark:bg-slate-700 animate-pulse rounded"
            />
          ))}
        </div>
      ) : (
        <section aria-label="Lista de usuarios">
          <ul className="flex flex-wrap place-content-center gap-3 list-none">
            {filteredClientes.map((cliente: Cliente) => (
              <li key={cliente.id}>
                <ClienteCard cliente={cliente} onEdit={onEdit} onDelete={handleDelete} />
              </li>
            ))}
          </ul>
        </section>
      )}
      
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={mode === 'create' ? 'Crear Cliente' : 'Editar Cliente'}
      >
        <ClienteForm
          onSubmit={handleSubmit}
          defaultValues={mode === 'edit' ? editing ?? undefined : undefined}
        />
      </Modal>
    </section> 
  );
};

export default ClientePage
