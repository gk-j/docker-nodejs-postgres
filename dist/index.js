import express from "express";
import { PrismaClient } from "./generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
const app = express();
const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: "postgresql://postgres:password@localhost:5432/postgres" })
});
app.get("/", async (req, res) => {
    try {
        const name = req.body;
        const users = await prisma.user.findMany({
            where: {
                name: name
            }
        });
        if (!users) {
            return res.json({ message: "no user found" });
        }
        return res.json({ users: users });
    }
    catch (error) {
        res.json({ error: error });
    }
});
app.get("/rndm", (req, res) => {
    res.json({ message: Math.random() });
});
app.post("/", async (req, res) => {
    try {
        const user = await prisma.user.create({
            data: {
                name: Math.random().toString(),
                password: Math.random().toString()
            }
        });
        return res.json({ user: user });
    }
    catch (error) {
        res.json({ error: error });
    }
});
app.listen(3000);
//# sourceMappingURL=index.js.map