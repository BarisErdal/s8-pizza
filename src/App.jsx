import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import OrderPizza from './components/OrderPizza';
import HomePage from './components/HomePage';
import OrderedPage from './components/OrderedPage';
import { BrowserRouter, Switch, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Switch>
        <Route path="/order">
          <OrderPizza />
        </Route>

        <Route path="/" exact>
          <HomePage />
        </Route>

        <Route path="/ordered">
          <OrderedPage />
        </Route>
      </Switch>
    </BrowserRouter>
  );
}

export default App;
