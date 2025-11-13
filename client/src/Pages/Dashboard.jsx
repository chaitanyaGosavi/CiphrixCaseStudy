
import React, { useEffect, useState } from 'react'
import TaskCard from "../Components/TaskCard";
import EditTaskModal from '../Components/EditTaskModal';
import { Plus } from 'iconoir-react';
import { createTask, deleteTask, getTasks, updateTask } from '../services/taskService';

const Dashboard = () => {

    const [currentPage, setCurrentPage] = useState(1);
    const [tasks, setTasks] = useState([]);
    const [editingTask, setEditingTask] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isAdding, setIsAdding] = useState(false);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const data = await getTasks();
            setTasks(data);
        } catch (err) {
            console.error(err);
        }
    };


    const handleAdd = () => {
        setEditingTask({
            id: Date.now(),
            title: "",
            description: "",
            status: "Pending",
            createdAt: new Date().toISOString(),
        });
        setIsAdding(true);
        setIsModalOpen(true);
    };

    const handleUpdateTask = async (taskId, updatedData) => {
        try {
            const updated = await updateTask(taskId, updatedData);
            setTasks(tasks.map((t) => (t._id === taskId ? updated : t)));
        } catch (err) {
            console.error(err);
        }
    };

    const handleDeleteTask = async (taskId) => {
        try {
            await deleteTask(taskId);
            setTasks(tasks.filter((t) => t._id !== taskId));
        } catch (err) {
            console.error(err);
        }
    };


    const handleEdit = (task) => {
        setEditingTask(task);
        setIsAdding(false);
        setIsModalOpen(true);
    };
    const handleAddTask = async (newTask) => {
        try {
            const created = await createTask(newTask);
            setTasks([...tasks, created]);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSave = (task) => {
        if (isAdding) {
            handleAddTask(task);
        } else {
            handleUpdateTask(task._id, task)
        }
        setIsModalOpen(false);
    };
    const handleDelete = (id) => {
        handleDeleteTask(id);
    };

    const tasksPerPage = 10;

    // Calculate total pages
    const totalPages = Math.ceil(tasks.length / tasksPerPage);

    // Get tasks for current page
    const indexOfLastTask = currentPage * tasksPerPage;
    const indexOfFirstTask = indexOfLastTask - tasksPerPage;
    const currentTasks = tasks.slice(indexOfFirstTask, indexOfLastTask);

    // Handle page change
    const goToNextPage = () => {
        if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
    };

    const isAdmin = JSON.parse(localStorage.getItem("user")).role === "Admin";


    const goToPrevPage = () => {
        if (currentPage > 1) setCurrentPage((prev) => prev - 1);
    };

    return (
        <div className="flex flex-col h-[85vh] justify-between">
            <div className='w-full h-full flex flex-col gap-2 justify-between'>

                <div className="flex items-center justify-between">
                    <h1 className="text-lg sm:text-2xl font-bold text-gray-800 dark:text-gray-100">
                        Task List
                    </h1>
                    <button
                        onClick={handleAdd}
                        className="flex items-center gap-2 px-2 py-1 border-2 border-blue-500 hover:bg-blue-700 dark:text-white  hover:text-white text-gray-700 rounded-lg font-medium transition-all"
                    >
                        <Plus className="w-5 h-5" />
                        Add Task
                    </button>
                </div>


                {/* Task Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 p-2 overflow-y-scroll [&::-webkit-scrollbar]:w-2
  [&::-webkit-scrollbar-track]:rounded-full
  [&::-webkit-scrollbar-track]:bg-gray-100  
  [&::-webkit-scrollbar-thumb]:rounded-full
  [&::-webkit-scrollbar-thumb]:bg-blue-500
  dark:[&::-webkit-scrollbar-track]:bg-neutral-700
  dark:[&::-webkit-scrollbar-thumb]:bg-blue-500">
                    {currentTasks.map((task) => (
                        <TaskCard
                            key={task._id}
                            task={task}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            isAdmin={isAdmin} // change later with auth role
                        />
                    ))}
                </div>

                {/* Pagination Controls */}
                <div className="flex justify-center items-center gap-3">
                    <button
                        onClick={goToPrevPage}
                        disabled={currentPage === 1}
                        className="px-3 py-1.5 bg-gray-200 dark:bg-gray-700 rounded-md disabled:opacity-50 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
                    >
                        {"<"}
                    </button>

                    <span className="text-gray-700 dark:text-gray-300">
                        Page {currentPage} of {totalPages}
                    </span>

                    <button
                        onClick={goToNextPage}
                        disabled={currentPage === totalPages}
                        className="px-3 py-1.5 bg-gray-200 dark:bg-gray-700 rounded-md disabled:opacity-50 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
                    >
                        {">"}
                    </button>
                </div>

            </div>

            {isModalOpen ? <EditTaskModal
                task={editingTask}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSave}
                isAdding={isAdding}
            /> : ""}
        </div>
    );
}

export default Dashboard

