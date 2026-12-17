
import { RouterProvider } from "react-router-dom";
import AllRoutes from "./Routes/AllRoutes";
import { AuthProvider } from "./features/auth/context/AuthContext";

const App = () => {
  return (
    <AuthProvider>
      <RouterProvider router={AllRoutes} />
    </AuthProvider>
  );
};

export default App;
