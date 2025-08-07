import { Request, Response } from "express";
import { Task } from "../models/task";
import { v4 as uuidv4 } from "uuid";
import path from "path";
import fs from "fs";

let tasksArray: Task[] = [];

const dataPath = path.join(__dirname, '..', 'data', 'tasks.json');

const readTasks = (): Task[] => {
    const data = fs.readFileSync(dataPath, 'utf-8');
    return JSON.parse(data || '[]');
}

const writeTasks = (tasks: Task[]) => {
    fs.writeFileSync(dataPath, JSON.stringify(tasks, null, 2));
}

export const createTask = (requisition: Request, response: Response) => {
    const { title, description } = requisition.body;

    if (!title || title.trim() === '') {
        return response.status(400).json({ error: "Title is required" });
    }

    const tasksArray = readTasks();

    const newTask: Task = {
        id: uuidv4(),
        title,
        description,
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
    };

    tasksArray.push(newTask);
    writeTasks(tasksArray);
    return response.status(201).json(newTask);
}

export const getTasks = (requisition: Request, response: Response) => {
    tasksArray = readTasks();
    return response.status(200).json(tasksArray);
}

export const getTaskById = (requisiton: Request, response: Response) => {
    const { id } = requisiton.params;
    const tasksArray = readTasks();
    const task = tasksArray.find(task => task.id === id);

    if (!task) {
        return response.status(404).json({ error: "Task not found" });
    }


    return response.status(200).json(task);
}

export const deleteTask = (req: Request, res: Response) => {
    const tasks = readTasks();
    const newTasks = tasks.filter(t => t.id !== req.params.id);
    if (tasks.length === newTasks.length) {
        return res.status(404).json({ error: 'Task not found' });
    }
    writeTasks(newTasks);
    return res.status(204).send();
};

export const updateTask = (req: Request, res: Response) => {
    const tasks = readTasks();
    const index = tasks.findIndex(t => t.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Task not found' });

    const { title, description, completed } = req.body;
    const task = tasks[index];

    const updatedTask = {
        ...task,
        title: title ?? task.title,
        description: description ?? task.description,
        completed: completed ?? task.completed,
        updatedAt: new Date(),
    };

    tasks[index] = updatedTask;
    writeTasks(tasks);

    return res.status(200).json(updatedTask);
};