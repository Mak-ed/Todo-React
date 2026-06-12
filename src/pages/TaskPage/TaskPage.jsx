import { useEffect, useState } from "react"
import index from "@/shared/api/tasks"

const TaskPage = (props) => {
    const { params } = props
    const taskId = params.id

    const [task, setTask] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [hasError, setHasError] = useState(false)

    useEffect(() => {
        index.getById(taskId)
            .then((taskData) => {
                setTask(taskData)
                setHasError(false)
            })
            .catch(() => {
                setHasError(true)
            })
            .finally(() => {
                setIsLoading(false)
            })
    }, [])

    if (isLoading) {
        return <div><h1>Loading...</h1></div>
    }

    if (hasError) {
        return <div><h1>Task not found!</h1></div>
    }

    return (
        <div>
            <h1>{task.title}</h1>
            <p>{task.isDone ? 'Задача выполнена' : 'Задача не выполнена'}</p>
        </div>
    )
}

export default TaskPage