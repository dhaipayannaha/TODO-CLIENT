import { useState, useEffect } from "react";
import { todosContext } from "./TodosContext";
import type { SaveData, Todo, TodoInput, TodoProviderProps, User } from "@/Types/types";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

const API_URL = import.meta.env.VITE_API_URL || "https://todo-server-six-delta.vercel.app/users";


const TodosProvider = ({ children }: TodoProviderProps) => {
    const [todos, setTodos] = useState<Todo[]>([])
    const [loading, setLoading] = useState<boolean>(true);
    const [allEditMode, setAllEditMode] = useState<boolean>(false);
    const [search, setSearch] = useState<string>("");
    const [date, setDate] = useState<string>("");
    const [job, setJob] = useState<string>("");
    const [project, setProject] = useState<string>("");

    useEffect(() => {
        setLoading(true);
        fetch(`${API_URL}`)
            .then(res => res.json())
            .then((data: User[]) => {
                const mappedTodos: Todo[] = data.map((user) => ({
                    ...user,
                    point: Number(user.point),
                    createdAt: new Date(user.createdAt)
                }));
                setTodos(mappedTodos);
            })
            .catch(err => console.error("Failed to fetch todos:", err))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        if (todos.length > 0) {
            const workingItems = todos.filter(todo => todo.working && !todo.deleted);
            const pendingItems = todos.filter(todo => !todo.working && !todo.deleted);

            localStorage.setItem("workingCount", workingItems.length.toString());
            localStorage.setItem("pendingCount", pendingItems.length.toString());
            localStorage.setItem("pendingTodos", JSON.stringify(pendingItems));
        }
    }, [todos]);

    // Monitor editing state and deactivate allEditMode when no items are being edited
    useEffect(() => {
        if (allEditMode) {
            const hasEditingItems = todos.some(todo => !todo.working && todo.editing);
            if (!hasEditingItems) {
                setAllEditMode(false);
            }
        }
    }, [todos, allEditMode]);



    const handleAddToDo = ({ name, date, point, workPosition, gender, projectName, JobId }: TodoInput) => {

        const newTodoData: Omit<Todo, "_id"> =
        {
            name,
            date,
            point,
            completed: false,
            createdAt: new Date(),
            working: false,
            achivement: false,
            workPosition,
            gender,
            projectName,
            JobId,
            editing: false,
            deleted: false
        }


        fetch(`${API_URL}`, {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newTodoData)
        })
            .then((res) => res.json())
            .then(data => {
                if (data.insertedId) {
                    const addedUser: Todo = {
                        ...newTodoData,
                        _id: data.insertedId
                    }
                    setTodos((prev) => [...prev, addedUser])
                    Swal.fire({
                        position: "center",
                        icon: "success",
                        title: "Your work has been saved",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            })
    }

    const handleDelete = (id: string) => {
        Swal.fire({
            title: "Do you want to permanently delete this item?",
            text: "This action cannot be undone!",
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: "Delete permanently",
            denyButtonText: `Don't delete`,
            confirmButtonColor: "#e24014",
            icon: "warning"
        })
            .then(result => {
                if (result.isConfirmed) {
                    fetch(`${API_URL}/${id}`, {
                        method: 'DELETE',
                    })
                        .then(res => res.json())
                        .then(data => {
                            if (data.deletedCount) {
                                const newUsers = todos.filter(user => user._id !== id);
                                setTodos(newUsers);
                                Swal.fire("Deleted!", "Item permanently deleted.", "success");
                            }
                        })
                        .catch(err => {
                            console.error("Error deleting todo:", err);
                            Swal.fire("Error!", "Failed to delete item.", "error");
                        });
                } else if (result.isDenied) {
                    Swal.fire("Item not deleted", "", "info");
                }
            })
    }

    const toggleTodoAsComplete = (id: string) => {
        setTodos((prev) => {
            const newTodos = prev.map((todo) => {
                if (todo._id === id) {
                    const newCompleted = !todo.completed;
                    // If allEditMode is active and checking, enter edit mode
                    // If unchecking, exit edit mode
                    return { ...todo, completed: newCompleted, editing: newCompleted && allEditMode ? true : (newCompleted ? todo.editing : false) }
                }
                return todo;
            })
            return newTodos;
        })
    }

    const handleMove = (id: string, access?: string) => {
        const todoToUpdate = todos.find(todo => todo._id === id);
        if (!todoToUpdate) return;

        const newWorkingStatus = !todoToUpdate.working;
        let newAchievementStatus = !todoToUpdate.achivement;
        const newCompletedStatus = todoToUpdate.working ? false : todoToUpdate.completed;

        const now = new Date().toISOString();
        let updatedFields: any = {
            working: newWorkingStatus,
            achivement: newAchievementStatus,
            completed: newCompletedStatus
        };

        const existingHistory = todoToUpdate.workHistory || [];

        if (newWorkingStatus) {
            // Starting work: Record start time
            updatedFields.workingStartTime = now;
            updatedFields.workHistory = [...existingHistory, { start: now }];
        } else if (todoToUpdate.workingStartTime) {
            // Stopping work: Record end time and calculate session duration
            updatedFields.workingEndTime = now;
            const startTime = new Date(todoToUpdate.workingStartTime).getTime();
            const endTime = new Date(now).getTime();
            const sessionDuration = endTime - startTime;
            updatedFields.totalWorkingTime = (todoToUpdate.totalWorkingTime || 0) + sessionDuration;

            const lastSession = existingHistory[existingHistory.length - 1];
            if (lastSession && !lastSession.end) {
                const updatedLastSession = { ...lastSession, end: now, duration: sessionDuration };
                updatedFields.workHistory = [...existingHistory.slice(0, -1), updatedLastSession];
            } else {
                // Fallback if no matching start session found in history
                updatedFields.workHistory = [...existingHistory, { start: todoToUpdate.workingStartTime, end: now, duration: sessionDuration }];
            }
        }

        if (access === 'notWorking') {
            newAchievementStatus = false;
            updatedFields.achivement = false;
        }

        fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(updatedFields)
        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount > 0 || data.upsertedCount > 0) {
                    const updatedTodos = todos.map((todo) => {
                        if (todo._id === id) {
                            return { ...todo, ...updatedFields }
                        }
                        return todo;
                    })
                    setTodos(updatedTodos);
                    toast.success(newWorkingStatus ? 'Moved to working!' : 'Moved back to pending!');
                }
            })
            .catch(err => {
                console.error("Error moving todo:", err);
                toast.error('Failed to move item');
            })
    }

    const handlePoint = (id: string) => {
        const targetTodo = todos.find(todo => todo._id === id);
        if (!targetTodo) return;

        const newPoint = (targetTodo.point || 0) + 1;
        const newAchievementStatus = !targetTodo.achivement;

        // Optimistic update
        const updatedTodos = todos.map((todo) => {
            if (todo._id === id) {
                return { ...todo, point: newPoint, achivement: newAchievementStatus }
            }
            return todo;
        });
        setTodos(updatedTodos);
        Swal.fire({
            position: "center",
            icon: "success",
            title: "Point Added",
            showConfirmButton: false,
            timer: 1500
        });

        fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify({ point: newPoint, achivement: newAchievementStatus })
        })
            .then(res => res.json())
            .then(data => {
                if (!(data.modifiedCount > 0 || data.upsertedCount > 0)) {
                    console.error("Failed to update point on server", data);

                    // Optionally revert here, but if modifiedCount is 0 it might just mean no change needed
                }
            })
            .catch(err => {
                console.error("Error updating point:", err);
                // Revert state on error
                setTodos(todos);
            })
    }

    const toggleTodoAsCompleteAll = () => {
        setTodos((prev) => {
            const allCompleted = prev.filter(todo => !todo.working).every(todo => todo.completed);
            const newTodos = prev.map((todo) => {
                if (!todo.working) {
                    // If unchecking all, also exit edit mode for all
                    return { ...todo, completed: !allCompleted, editing: allCompleted ? false : todo.editing }
                }
                return todo;
            })
            return newTodos;
        })
    }

    const handleDeleteAll = () => {
        const todosToDelete = todos.filter(todo => !todo.working && todo.completed);
        if (todosToDelete.length === 0) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Please select all OR specific select!"
            });
            return;
        }

        const ids = todosToDelete.map(todo => todo._id);

        Swal.fire({
            title: "Do you want to delete these items?",
            text: "These items will be moved to history.",
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: "Delete",
            denyButtonText: `Don't delete`,
            confirmButtonColor: "#e24014",
            icon: "warning"
        })
            .then(result => {
                if (result.isConfirmed) {
                    fetch(`${API_URL}`, {
                        method: 'PUT',
                        headers: {
                            'content-type': 'application/json'
                        },
                        body: JSON.stringify({ ids, deleted: true, completed: false })
                    })
                        .then(res => res.json())
                        .then(data => {
                            if (data.modifiedCount > 0) {
                                setTodos((prev) => {
                                    return prev.map((todo) => {
                                        if (ids.includes(todo._id)) {
                                            return { ...todo, deleted: true, completed: false }
                                        }
                                        return todo;
                                    })
                                })
                                Swal.fire("Deleted!", "Items moved to history.", "success");
                            }
                        })
                        .catch(err => {
                            console.error("Error deleting todos:", err);
                            Swal.fire("Error!", "Failed to delete items.", "error");
                        });
                } else if (result.isDenied) {
                    // Uncheck all items that were selected for deletion
                    setTodos((prev) => {
                        return prev.map((todo) => {
                            if (ids.includes(todo._id)) {
                                return { ...todo, completed: false }
                            }
                            return todo;
                        })
                    })
                    Swal.fire("Items not deleted", "", "info");
                }
            })
    }

    const handleMoveAll = () => {
        // Find all todos that are NOT working AND are completed (checked)
        const todosToMove = todos.filter(todo => !todo.working && todo.completed);
        if (todosToMove.length === 0) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Please select all OR spacific select!"
            });
            return;
        }
        const ids = todosToMove.map(todo => todo._id);

        if (ids.length === 0) return; // Nothing to update

        const now = new Date().toISOString();

        setTodos((prev) => {
            return prev.map((todo) => {
                if (!todo.working && todo.completed) {
                    const existingHistory = todo.workHistory || [];
                    return {
                        ...todo,
                        working: true,
                        achivement: false,
                        workingStartTime: now,
                        workHistory: [...existingHistory, { start: now }]
                    }
                }
                return todo;
            })
        })

        fetch(`${API_URL}`, {
            method: 'PUT',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify({
                ids,
                working: true,
                achivement: false,
                workingStartTime: now,
                // On server side, we might need to handle bulk history update, 
                // but for now let's sync the essential fields.
            })
        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount > 0 || data.upsertedCount > 0) {
                    toast.success('All selected items moved to working!', { position: "top-left" });
                } else {
                    console.error("Failed to update items on server", data);
                }
            })
            .catch(err => {
                console.error("Error moving todos:", err);
                toast.error('Failed to move items', { position: "top-left" });
                setTodos(todos); // Revert on error
            })
    }

    const handleEditAll = () => {
        const todosToEdit = todos.filter(todo => !todo.working && todo.completed);
        if (todosToEdit.length === 0) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Please select all OR spacific select!"
            });
            return;
        }

        const ids = todosToEdit.map(todo => todo._id);

        if (ids.length === 0) return; // Nothing to update

        // Activate All Edit mode
        setAllEditMode(true);

        setTodos((prev) => {
            return prev.map((todo) => {
                if (!todo.working && todo.completed) {
                    return { ...todo, editing: true }
                }
                return todo;
            })
        })
    }

    const handleEditActive = (id: string) => {
        setTodos((prev) => {
            return prev.map((todo) => {
                if (todo._id === id) {
                    return { ...todo, editing: true }
                }
                return todo;
            })
        })
    }

    const handleSaveTodo = (id: string, data: SaveData) => {
        Swal.fire({
            title: "Do you want to save the changes?",
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: "Save",
            denyButtonText: `Don't save`
        })
            .then(result => {
                if (result.isConfirmed) {
                    setTodos((prev) => {
                        return prev.map((todo) => {
                            if (todo._id === id) {
                                return { ...todo, ...data, editing: false, completed: false }
                            }
                            return todo;
                        })
                    })

                    fetch(`${API_URL}/${id}`, {
                        method: 'PUT',
                        headers: {
                            'content-type': 'application/json'
                        },
                        body: JSON.stringify(data)
                    })
                        .then(res => res.json())
                        .then(data => {
                            if (data) {
                                Swal.fire("Saved!", "", "success");
                            }
                        })
                        .catch(err => console.error("Error saving todo:", err));

                } else if (result.isDenied) {
                    // Exit edit mode without saving changes
                    setTodos((prev) => {
                        return prev.map((todo) => {
                            if (todo._id === id) {
                                return { ...todo, editing: false, completed: false }
                            }
                            return todo;
                        })
                    })
                    Swal.fire("Changes are not saved", "", "info");
                }
            })
    }

    const handleRemove = (id: string) => {
        const todoToUpdate = todos.find(todo => todo._id === id);
        if (!todoToUpdate) return;

        Swal.fire({
            title: "Do you want to delete this item?",
            text: "This item will be moved to history.",
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: "Delete",
            denyButtonText: `Don't delete`,
            confirmButtonColor: "#e24014",
            icon: "warning"
        })
            .then(result => {
                if (result.isConfirmed) {
                    fetch(`${API_URL}/${id}`, {
                        method: 'PUT',
                        headers: {
                            'content-type': 'application/json'
                        },
                        body: JSON.stringify({ deleted: true })
                    })
                        .then(res => res.json())
                        .then(data => {
                            if (data) {
                                setTodos((prev) => {
                                    return prev.map((todo) => {
                                        if (todo._id === id) {
                                            return { ...todo, deleted: true }
                                        }
                                        return todo;
                                    })
                                })
                                Swal.fire("Deleted!", "Item moved to history.", "success");
                            }
                        })
                        .catch(err => {
                            console.error("Error deleting todo:", err);
                            Swal.fire("Error!", "Failed to delete item.", "error");
                        });
                } else if (result.isDenied) {
                    // Uncheck the item when user clicks "Don't delete"
                    setTodos((prev) => {
                        return prev.map((todo) => {
                            if (todo._id === id) {
                                return { ...todo, completed: false }
                            }
                            return todo;
                        })
                    })
                    Swal.fire("Item not deleted", "", "info");
                }
            })
    }

    const handleRestore = (id: string) => {
        Swal.fire({
            title: "Do you want to restore this item?",
            text: "This action cannot be undone!",
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: "Restore",
            denyButtonText: `Don't restore`,
            confirmButtonColor: "#e24014",
            icon: "warning"
        })
            .then(result => {
                if (result.isConfirmed) {
                    fetch(`${API_URL}/${id}`, {
                        method: 'PUT',
                        headers: {
                            'content-type': 'application/json'
                        },
                        body: JSON.stringify({ deleted: false })
                    })
                        .then(res => res.json())
                        .then(data => {
                            if (data) {
                                setTodos((prev) => {
                                    return prev.map((todo) => {
                                        if (todo._id === id) {
                                            return { ...todo, deleted: false, working: false }
                                        }
                                        return todo;

                                    })
                                })
                                Swal.fire("Restored!", "Item restored successfully.", "success");
                            }
                        })
                        .catch(err => {
                            console.error("Error restoring todo:", err);
                            Swal.fire("Error!", "Failed to restore item.", "error");
                        });
                } else if (result.isDenied) {
                    Swal.fire("Item not restored", "", "info");
                }
            })
    }

    return (
        <todosContext.Provider value={{ todos, loading, search, setSearch, handleAddToDo, toggleTodoAsComplete, handleDelete, handleMove, handlePoint, toggleTodoAsCompleteAll, handleMoveAll, handleDeleteAll, handleEditActive, handleSaveTodo, handleEditAll, handleRemove, handleRestore, date, setDate, job, setJob, project, setProject }}>
            {children}
        </todosContext.Provider>
    );
};

export default TodosProvider;