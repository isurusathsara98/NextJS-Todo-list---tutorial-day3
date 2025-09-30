'use client'
import React, { use, useEffect, useState } from 'react'
import Image from 'next/image';
import AddCircleIcon from '@mui/icons-material/AddCircle';

function TodoList() {
    const getListFromLocalStorage = () => {
    if (typeof window !== 'undefined') {
        const listState = localStorage.getItem('todoList')
        return listState ? JSON.parse(listState) : [];
    }
    };
    
    const [list, setList] = useState<string[]>(getListFromLocalStorage());
    const [input, setInput] = useState<string>("");
    const [error, setError] = useState<string>("");
    const [completed, setCompleted] = useState<Record<number, boolean>>({});
    const [mounted, setMounted] = useState(false);

     const toggleComplete = (index:number) => {
    setCompleted((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

    const addTask = () => {
        console.log(input)
        if (input.trim() && !list.includes(input)) {
            setList([...list, input]);
            setInput("");
        }
        else{
            setError(`${input} already exists`)
        }
    };
    useEffect(() => {
    const saved = localStorage.getItem('todoList');
    if (saved) {
      const parsed: string[] = JSON.parse(saved);
      setList(parsed);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem('todoList', JSON.stringify(list));
  }, [list, mounted]);

    const Remove = (index:number)=>{
        list.splice(index, 1);
        setList([...list]);
        const updatedCompleted = { ...completed };
        delete updatedCompleted[index];
        setCompleted(updatedCompleted);
    }

    useEffect(() => {
        if (error) {
            alert(error);
            setError("");
            setInput("");
        }
    }, [error])

    return (
        <div className='flex flex-col items-center justify-center mt-10 gap-5 min-h-screen'>
            
      <h1 className="text-3xl font-bold mt-5 font-Sans" >Todo List App</h1>
      <p className="text-2xl font-bold  font-Sans" >Manage your tasks efficiently</p>
            <div className='flex gap-5 relative'>
            <input type="text" value={input} 
            className='border-1 pr-20 border-white p-2 text-white min-w-80 rounded-md'
            onChange={(e) => setInput(e.target.value)} 
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            onFocus={(e) => e.target.value = ""}
            />

            <button className='absolute right-2 top-1/2 -translate-y-1/2 p-2 cursor-pointer' onClick={()=> addTask()} ><AddCircleIcon /></button>
            </div>
            <div className='flex flex-col items-center justify-center gap-5 mt-5 text-xl font-sans static'>
                {list?.length ==0? <Image src='/assets/searching.png' 
                alt="search" width={150} height={150} /> :""}
            {list?.length ==0? 
                <span >No todo tasks left</span> :
                <h2 className='font-bold text-xl '><u>List of tasks</u></h2>
            }
            </div>
           
            <ul>
                <div className='flex flex-col gap-3 text-lg font-Sans min-w-[450px]'>
                 {list?.map((item, index:number)=>
                    <li key={index} className="flex items-center justify-between bg-gray-800/40 rounded-md px-4 py-2 text-white"> 
                        <div className='flex items-center gap-3'>
                        <input type="checkbox" key={item} 
                        className="h-5 w-5 accent-green-500 cursor-pointer"
                        checked={!!completed[index]}
                        onChange={()=>toggleComplete(index)}/>
                        {completed[index] ? <s>{item}</s> : item}
                        </div>
                        <button className='text-sm bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition' onClick={()=>Remove(index)}>Delete</button>
                    </li>
                ) }
                </div>

            </ul>

        </div>
    )
}

export default TodoList
