// Class Based Component
// Functional Component
import { Fragment } from "react/jsx-runtime";
import NavbarComponent from "./components/NavbarComponent"
import TaskComponent from "./components/TaskComponent";
import ExerComponent from "./components/ExerComponent";

function App() {
    return (
    //<h1> My First Component</h1> JSX
    <Fragment>
        <h1> My First Component</h1>
        <NavbarComponent />
        <TaskComponent />
        <ExerComponent />
    </Fragment>
);
}


export default App;
