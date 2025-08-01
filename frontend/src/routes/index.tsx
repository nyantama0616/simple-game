import { createFileRoute } from '@tanstack/react-router'
import { Button } from "@chakra-ui/react"

export const Route = createFileRoute('/')({
  component: () => <App />,
})

const App = () => {
  return (
    <Button>Click me</Button>
  );
}

export default App
