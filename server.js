// server.js
const express = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});


io.on('connection', (socket) => {
    console.log(`Usuário conectado: ${socket.id}`);

    socket.on('novo_player', (dados) => {
        io.emit('novo_player', dados);
    });

    socket.on('entrar_sala', (dados) => {
        io.emit('entrar_sala', dados);
    });

    socket.on('info', (dados) => {
        io.emit('info', dados);
    });

    socket.on('mudar_player', (dados) => {
        socket.broadcast.emit('mudar_player', dados);
    });


    socket.on('comecar_jogo', (dados) => {
        io.emit('comecar_jogo', dados);
    });

    socket.on('cores_misterio', (dados) => {
        io.emit('cores_misterio', dados);
    });

    socket.on('selecionar_cor', (dados) => {
        io.emit('selecionar_cor', dados);
    });

    socket.on('comparar_cor', (dados) => {
        io.emit('comparar_cor', dados);
    });

    socket.on('disconnect', () => {
        console.log(`Usuário desconectado: ${socket.id}`);
    });
});

const PORT = process.env.PORT || 4000;

httpServer.listen(PORT, () => {
    console.log(`Servidor rodando com sucesso na porta ${PORT}`);
});