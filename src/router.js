import { createBrowserRouter } from 'react-router';
import Main from './components/Main/Main';
import Rules from './components/Rules/Rules';
import Game from './components/Game/Game';
import App from './App';

const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      { index: true, Component: Main },
      { path: "rules", Component: Rules },
      { path: "game", Component: Game },
    ]
  },
]);

export default router;
