const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
const PORT = 3000;

app.use(express.json());

async function startServer() {
    const connection = await mysql.createConnection(
        {
            host: 'localhost',
            user: 'root',
            password: 'root',
            database: 'spotify'
        }
    );

    app.get('/musica', async (req, res) => {
        try {
            const page = parseInt(req.query.page) || 1;
            const pagesize = parseInt(req.query.limit) || 20;
            const offset = (page - 1) * pagesize;

            const [rows] = await connection.execute(
                `SELECT name FROM music ORDER BY idMusic LIMIT ? OFFSET ?`,
                [pagesize.toString(), offset.toString()]
            );

            const [countResult] = await connection.execute('SELECT COUNT(*) AS total FROM music');
            const total = countResult[0].total || 0;

            res.json({
                current_page: page,
                page_size: pagesize,
                data: rows,
                total: total
            });

        }
        catch (err) {
            console.error(err);
            res.status(500).json({ error: 'Error interno' })
        }
    });

    app.listen(PORT, () => {
        console.log(`Servidor corriendo http://localhost:${PORT}/musica`)
    })

}

startServer();

/*
Actividad:
1. Crear una base de datos de una sola tabla
2. Llenar la base de datos (40-50 registros) para paginar
3. Adaptar el codigo a la base
*/