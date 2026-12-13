
import { RouterProvider } from "react-router-dom";
import AllRoutes from "./Routes/AllRoutes";

const App = () => {
  return (
    <RouterProvider router={AllRoutes} />
  );
};

export default App;
