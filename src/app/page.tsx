import Image from "next/image";
import TodoList from "./components/TodoList";
import TodoApp from "./components/GPTTodo";

export default function Home() {
  return (
    <div className="flex flex-col items-center  h-screen
     text-white bg-gradient-to-b from-gray-400 to-gray-800">
      
      <TodoList />
      <TodoApp />
    </div>
  );
}
