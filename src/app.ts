import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";
import routes from "../src/routes/routes"; 
import { sequelize } from "./config/database";

dotenv.config();

const app = express();
const server = createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});

const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


app.use('/api', routes);


io.on('connection', (socket) => {
    console.log('Cliente conectado:', socket.id);
    
    socket.on('disconnect', () => {
        console.log('Cliente desconectado:', socket.id);
    });
});


(global as any).io = io;


sequelize.sync()
    .then(() => {
        console.log('Database synchronized');
    })
    .catch((error: any) => {
        console.error('Error synchronizing database:', error);
    });


server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});