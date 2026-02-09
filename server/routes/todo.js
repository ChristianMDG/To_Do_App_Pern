import { Router } from "express";
import pool from "../config/db.js";

const router = Router();

// Create a todo
router.post("/", async (req, res) => {
    try{
        const { description,completed } = req.body;
        const newTodo = await pool.query(
            "INSERT INTO todo (description, completed) VALUES($1, $2) RETURNING todo_id, description, completed",
            [description, completed || false]);
        res.json(newTodo.rows[0]);

    }catch (err) {
        console.error(err.message);
    }
});


router.get("/", async (req, res) => {
    try{
        const allTodos = await pool.query("SELECT * FROM todo");
        res.json(allTodos.rows);
    }catch(err){
        console.error(err.message);
    }
});

router.get("/:id", async (req, res) => {
    try{
        const { id } = req.params;
        const todo = await pool.query("SELECT * FROM todo WHERE todo_id = $1", [id]);
        res.json(todo.rows[0]);
    }catch(err){
        console.error(err.message);
    }
});

router.put("/:id", async (req, res) => {
    try{
        const { id } = req.params;
        const { description, completed } = req.body;
        const updateTodo = await pool.query(
            "UPDATE todo SET description = $1, completed = $2 WHERE todo_id = $3 RETURNING todo_id, description, completed",
            [description, completed, id]
        );
        res.json(updateTodo.rows[0]);
    }catch(err){
        console.error(err.message);
    }
});

router.delete("/:id", async (req, res) => {
    try{
        const { id } = req.params;
        await pool.query("DELETE FROM todo WHERE todo_id = $1", [id]);
        res.json({ message: "Todo was deleted!" });
    }catch(err){
        console.error(err.message);
    }
});

export default router;