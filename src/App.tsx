import './App.css'
import { useState } from "react"
import toast from "react-hot-toast";
import type { TodoItem } from "./types/TodoItem";

const Page = () =>{
  const [itemInput, setItemInput] = useState('')
  const [list, setList] = useState<TodoItem[]>([
    { id:1, label: 'exemplo 1' , checked:false},
    { id:2, label: 'exemplo 2' , checked:false}

  ]);
const handleAddButton = () => {
  if (itemInput.trim() === '') {
    toast.error("Digite uma tarefa");
    return;
  }

  setList([
    ...list,
    { id: list.length + 1, label: itemInput, checked: false }
  ]);

  toast.success("Tarefa adicionada!");
  setItemInput('');
};

  const handleDeleteItem = (id: number) => {
    const deletar = window.confirm("Deseja realmente excluir esta tarefa?");
    if (deletar) {
    setList(list.filter(item => item.id !== id));
  };
      toast.success("Deletado com sucesso!");

  }

  const tootleItem = (id: number) => {
    let newList = [...list];
    for(let i in newList){
      if(newList[i].id === id){
        newList[i].checked = !newList[i].checked;
      }
    }
    setList(newList)
  };

  return (
<div className="w-screen h-screen flex flex-col items-center text-2xl">
  <h1 className="text-4xl mt-[120px] mb-[20px]">Lista de Tarefas</h1>

  {/* WRAPPER */}
  <div className="w-full max-w-[700px]">
    
    {/* INPUT */}
    <div className="flex my-2 p-4 rounded-md bg-gray-900 border-2 border-gray-500">
      <input 
        type="text"
        placeholder="O que deseja fazer?"
        className="flex-1 bg-white border border-black p-3 text-xl text-black rounded-md mr-3"
        value={itemInput}
        onChange={e => setItemInput(e.target.value)}
      />
      <button
        onClick={handleAddButton}
        className="bg-white text-xl rounded-md px-4 py-2 text-black hover:bg-gray-500"
      >
        Adicionar
      </button>
    </div>

    <p className="my-9 text-center">{list.length} itens na lista</p>

    {/* LISTA */}
    <ul className="list-disc pl-9">
      {list.map(item => (
        <li key={item.id} className="flex items-center gap-3 mb-2">
          <input
            type="checkbox"
            checked={item.checked}
            onChange={() => tootleItem(item.id)}
            className="w-6 h-6"
          />
          <span

            className={item.checked ? "line-through text-gray-400" : ""}>
            {item.label}
            
          </span>

          <button
            onClick={() => handleDeleteItem(item.id)}
            className="hover:underline ml-auto"
          >
            [ Deletar ]
          </button>
        </li>
      ))}
    </ul>

  </div>
</div>

  );
}

export default Page;