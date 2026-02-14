
import type { TodosContext } from "@/Types/types";
import { createContext, useContext } from "react";


export const todosContext = createContext<TodosContext | null>(null);
export  const useTodos = () => {
    const todosConsumer = useContext(todosContext);
    if (!todosConsumer) {
        throw new Error("useTodos must be used within");
    }
    return todosConsumer;
}