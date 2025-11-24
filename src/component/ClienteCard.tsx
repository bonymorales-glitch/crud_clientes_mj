import type { Cliente } from "../type/cliente.interface";

interface ClienteCardProps {
    cliente: Cliente;
    onEdit: (cliente: Cliente) => void;
    onDelete: (id: string)=> void;
}


export const ClienteCard = ({cliente, onEdit, onDelete}: ClienteCardProps) => {
    const initials = `${cliente.first_name?.[0] ?? ''} ${cliente.last_name?.[0] ?? ''}`.toUpperCase()

  return (
    <div className="bg-black/15 border-0 p-4 flex flex-col shadow-[8px_8px_16px_#b8b8b8,-8px_-8px_16px_#ffffff] hover:transform-[translateY(-6px)_translateZ(20px)_rotateX(6deg)_rotateY(6deg)]">
        <div className="items-center">
        {
          cliente.foto ? ( <img className="border rounded-2xl ml-4 items-center" src={cliente.foto} alt={cliente.first_name} />
        ):<div>{initials || 'U'}</div>}
        <header>
            <h3 className="font-semibold text-center">{cliente.first_name} {cliente.last_name}</h3>
            <p className="text-center">{cliente.email}</p>
        </header>
        </div>
        <nav className="items-center">
            <button className="bg-blue-400 rounded-2xl w-20 p-2 mt-4 transition-all duration-200 hover:translate-y-1 cursor-pointer" onClick={() => onEdit (cliente)}>Editar</button>
            <button className="bg-red-400 rounded-2xl w-20 p-2 m-2 hover:bg-amber-600 cursor-pointer" onClick={() => onDelete(cliente.id)}>Eliminar</button>
        </nav>
    </div>
  )
}

