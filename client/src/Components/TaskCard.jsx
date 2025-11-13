import { EditPencil, Trash } from 'iconoir-react'
import React from 'react'

const TaskCard = ({task, onEdit, onDelete, isAdmin}) => {
  return (
                    <div
                        key={task.id}
                        className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                    >
                        <div>
                            <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-gray-100">
                                {task.title}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                                {task.description}
                            </p>
                            <span className="text-gray-400">{new Date(task.createdAt).toLocaleString()}</span>
                        </div>

                        <div className="flex justify-between items-center mt-3">
                            <div className="flex items-center gap-2 text-sm">
                                <span
                                    className={`px-2 py-1 rounded-lg text-xs font-medium w-20 text-white text-center opacity-90 ${task.status === "Completed"
                                        ? "bg-green-600"
                                        : "bg-yellow-600"
                                        }`}
                                >
                                    {task.status}
                                </span>

                            </div>

                            {/* Edit/Delete Buttons */}
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => onEdit(task)}
                                    className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                                >
                                    <EditPencil className="w-5 h-5 text-blue-500" />
                                </button>

                                {isAdmin && (
                                    <button
                                        onClick={() => onDelete(task._id)}
                                        className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-700 transition"
                                    >
                                        <Trash className="w-5 h-5 text-red-500" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>  )
}

export default TaskCard
