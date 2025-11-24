import Footer from "./components/Footer";
import Header from "./components/Header";
import MainContent from "./components/MainContent";


function Page() {
    return (
        <>
            <Header />
            <MainContent />
            <Footer />
        </>
    );
}

export default function App() {
    return <Page />;
}


