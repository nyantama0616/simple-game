import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  component: () => <App />,
});

const App = () => {
  return <div>App</div>;
};

export default App;
