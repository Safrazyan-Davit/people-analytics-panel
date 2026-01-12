import './App.css';
import Header from "./components/Header";
import Tools from "./components/Tools";
import Table from "./components/Table";
import { ContextProvider } from "./Context";

function App() {
    return (
        <ContextProvider>
            <div className="container py-4">
                <Header />
                <div className="row g-4">
                    <Tools />
                    <Table />
                </div>
            </div>
        </ContextProvider>
    );
}

export default App;
