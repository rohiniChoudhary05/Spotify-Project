import Login from "../componets/Login";
import Register from "../componets/Register";
import { useSelector } from 'react-redux'
const AuthPage = () => {
     const {toggle} = useSelector((state) => state.Toggle )
  return (
    <div  className=" h-screen">
      { toggle ? (
        <Login  />
      ) : (
        <Register />
      )}
    </div>
  );
};

export default AuthPage;
