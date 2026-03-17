import AppProviders from './app/AppProviders';
import AppRouter from './routes/AppRouter';

const App = (): JSX.Element => (
  <AppProviders>
    <AppRouter />
  </AppProviders>
);

export default App;

