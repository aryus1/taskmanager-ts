import { Request, Response } from "express";
import { Task } from "../models/task";
import { v4 as uuidv4 } from "uuid";

let tasksArray: Task[] = [];

export const createTask = (requisition: Request, response: Response) => {
    const { title, description } = requisition.body;

    if (!title || title.trim() === '') {
        return response.status(400).json({ error: "Title is required" });
    }

    const newTask: Task = {
        id: uuidv4(),
        title,
        description,
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
    };

    tasksArray.push(newTask);
    return response.status(201).json(newTask);
}

export const getTasks = (requisition: Request, response: Response) => {
    return response.status(200).json(tasksArray);
}

export const getTaskById = (requisiton: Request, response: Response) => {
    const { id } = requisiton.params;
    const task = tasksArray.find(task => task.id === id);

    if (!task) {
        return response.status(404).json({ error: "Task not found" });
    }

    return response.status(200).json(task);
}

export const deleteTask = (requisition: Request, response: Response) => {
    const { id } = requisition.params;

    const task = tasksArray.find(task => task.id === id);

    if (!task) {
        return response.status(404).json({ error: "Task not found" });
    }

    tasksArray = tasksArray.filter(task => task.id !== id);
    return response.status(204).send();
}

export const putTask = (requisition: Request, response: Response) => {
    const { id } = requisition.params;
    const { title, description, completed } = requisition.body;
    const taskIndex = tasksArray.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return response.status(404).json({ error: "Task not found" });
    }

    tasksArray[taskIndex] = {
        ...tasksArray[taskIndex],
        title: title ?? tasksArray[taskIndex].title,
        description: description ?? tasksArray[taskIndex].description,
        completed: completed ?? tasksArray[taskIndex].completed,
        updatedAt: new Date(),
    }

    return response.status(200).json(tasksArray[taskIndex]);
}