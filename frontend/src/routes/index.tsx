import { createFileRoute } from '@tanstack/react-router'
import { Button } from "@chakra-ui/react"

export const Route = createFileRoute('/')({
  component: () => <App />,
})

const App = () => {
  return (
    <div>
      <Button>Click me</Button>
    </div>
  );
}

export default App
