import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Main from "./components/Main";


function Page() {
    return (
        <>
            <Navbar />
            <Main />
            <Footer />
        </>
    );
}

export default function App() {
    return <Page />;
}


