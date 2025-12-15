import { IntlProvider } from 'react-intl';
import Francais from './lang/fr.json';
import LoginProvider from './contexts/LoginContext';
import SportProvider from './contexts/SportContext';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './components/Login/Login';
import Menu from './components/Menu/Menu';
import SportList from './components/SportList';
import SportForm from './components/SportForm';

function App() {
  const locale = 'fr';

  return (
    <IntlProvider locale={locale} messages={Francais}>
      <LoginProvider>
        <SportProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Menu />}>
                <Route index element={<><SportList /><SportForm /></>} />
              </Route>
              <Route path="/login" element={<Login />} />
            </Routes>
          </BrowserRouter>
        </SportProvider>
      </LoginProvider>
    </IntlProvider>
  );
}

export default App;
