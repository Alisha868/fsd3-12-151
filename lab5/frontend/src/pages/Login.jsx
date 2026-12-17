
const Login = ({ setLogin }) => {
  const handleLogin = () => {
    setLogin(true);
  };

  return (
    <div>
      <h1>Login Page</h1>
      <input 
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

};

export default Login
