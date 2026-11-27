import { useState } from 'react';
const checkAuth = () => localStorage.getItem('demoAuth') === 'true';

const LoginPage = () => <h3>Please login to continue</h3>;

const MyComponent = ({ name }) => (
  <h3>Welcome {name}, this is a private component</h3>
);

const withAuth = (WrappedComponent) => {
  return (props) => {
    const isAuthenticated = checkAuth();
    return isAuthenticated ? <WrappedComponent {...props} /> : <LoginPage />;
  };
};

const PrivateComponent = withAuth(MyComponent); 

export default function HocDemo() {
  const [, setTick] = useState(0);

  const toggle = () => {
    localStorage.setItem('demoAuth', checkAuth() ? 'false' : 'true');
    setTick((t) => t + 1); 
  };

  return (
    <div className="card wide">
      <h2>Higher-Order Component Demo</h2>
      <p>Auth status: <strong>{checkAuth() ? 'Logged in' : 'Logged out'}</strong></p>
      <button onClick={toggle}>
        {checkAuth() ? 'Logout' : 'Login'}
      </button>
      <PrivateComponent name="Lakshit" />
    </div>
  );
}