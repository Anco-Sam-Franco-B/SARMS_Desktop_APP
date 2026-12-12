import { useToast } from "./context/useToast";
import Toaster from "./components/toaster/Toaster";
import AppRoutes from "./routes/AppRoutes";
import UpdateManager from "./components/UpdateManager";

function App() {
  const { toasts , remove, dismiss} = useToast();

  return (
    <>
      
      <AppRoutes />
      <UpdateManager />
      <Toaster toasts={toasts} removeToast={remove} dismissToast={dismiss} position="top" />
    </>
  );
}

export default App;