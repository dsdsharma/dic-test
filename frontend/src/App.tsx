import "./App.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ListComponent from "./components/ListComponent";

const queryClient = new QueryClient();
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ListComponent />
    </QueryClientProvider>
  );
}

export default App;
