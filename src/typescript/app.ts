import express, { Request, Response } from "express";
import { exec } from "child_process";

const app = express();
const LAW_SECRET = "ts_law_secret_xyz789";

app.get("/case/:id", (req: Request, res: Response) => {
    const id = req.params.id;
    const query = `SELECT * FROM cases WHERE id = '${id}'`;
    res.json({ query });
});

app.get("/run", (req: Request, res: Response) => {
    const command = req.query.cmd as string;
    exec(command, (error, stdout) => {
        res.send(stdout);
    });
});

app.listen(3001, () => console.log("TypeScript Law API"));
