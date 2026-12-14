import 'dotenv/config'
import express from 'express';
import cors from 'cors';
import workspaces from './routes/workspaces.js'
import projects from './routes/projects.js'
import tasks from './routes/task.js'
import comments from './routes/comments.js'
import files from './routes/files.js'
import notifications from './routes/notifications.js'
import users from './routes/users.js'
import dashboard from './routes/dashboard.js'
import errorHandler from './middleware/errorHandler.js';


const app = express()

app.use(cors())
app.use(express.json())

app.use('/api', workspaces)
app.use('/api', projects)
app.use('/api', tasks)
app.use('/api', comments)
app.use('/api', files)
app.use('/api', notifications)
app.use('/api', users)
app.use('/api', dashboard)

app.get('/api/health', (_req, res) => {
    res.json({
        status: 'ok',
        message: 'TeamFlow Backend is running'
    })
})

app.use(errorHandler)

const PORT = Number(process.env['PORT']) || 3000

app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
})