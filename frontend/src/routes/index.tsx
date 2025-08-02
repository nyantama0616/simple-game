import { createFileRoute } from '@tanstack/react-router';

const x = 1;

export const Route = createFileRoute('/')({
  component: () => <App />,
});

const App = () => {
  return <Hoge />;
};

function Hoge() {
  return <div>Hoge</div>;
}

export default App;
