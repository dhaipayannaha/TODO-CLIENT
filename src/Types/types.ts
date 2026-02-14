import type { ReactNode } from "react";

export type WorkSession = {
    start: string;
    end?: string;
    duration?: number;
};

export type TodoInput = {
    name: string;
    date: string;
    point: number;
    workPosition: string;
    gender: string;
    projectName: string;
    JobId: string;
}

export type Todo = {
    _id: string;
    name: string;
    completed: boolean;
    date: string;
    point: number;
    workPosition: string;
    working: boolean;
    achivement: boolean;
    createdAt: Date;
    gender: string;
    projectName: string;
    JobId: string;
    editing: boolean;
    deleted: boolean;
    workingStartTime?: string;
    workingEndTime?: string;
    totalWorkingTime?: number;
    workHistory?: WorkSession[];
}

export type TodosContext = {
    todos: Todo[];
    loading: boolean;
    search: string;
    setSearch: (value: string) => void;
    date: string;
    setDate: (value: string) => void;
    job: string;
    setJob: (value: string) => void;
    project: string;
    setProject: (value: string) => void;
    handleAddToDo: (todo: TodoInput) => void;
    toggleTodoAsComplete: (id: string) => void;
    handleDelete: (id: string) => void;
    handleMove: (id: string, access?: string) => void;
    handlePoint: (id: string) => void;
    toggleTodoAsCompleteAll: () => void;
    handleMoveAll: () => void;
    handleEditAll: () => void;
    handleDeleteAll: () => void;
    handleEditActive: (id: string) => void;
    handleSaveTodo: (id: string, data: { name: string, workPosition: string, projectName: string }) => void;
    handleRemove: (id: string) => void;
    handleRestore: (id: string) => void;
}

export interface TodoProviderProps {
    children: ReactNode;
}

export interface User {
    _id: string;
    name: string;
    date: string;
    point: number;
    completed: boolean;
    createdAt: string;
    workPosition: string;
    working: boolean;
    achivement: boolean;
    gender: string;
    projectName: string;
    JobId: string;
    editing: boolean;
    deleted: boolean;
    workingStartTime?: string;
    workingEndTime?: string;
    totalWorkingTime?: number;
    workHistory?: WorkSession[];
}
export interface UserPromise {
    userPromise: Promise<User[]>
}

export interface SaveData {
    name: string;
    workPosition: string;
    projectName: string;
}