import Router from "./routing/Router"
import TaskPage from "@/pages/taskPage"
import TasksPage from "@/pages/TasksPage"
import './styles'

const App = () => {
  const routes = {
    '/': TasksPage,
    '/tasks/:id': TaskPage,
    '*': () => <div><h2>404 Page not found</h2></div>,
  }

  return (
    <Router routes={routes} />
  )
}

export default App