import './App.css'
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"
// import SecurityContextProvider from "./context/SecurityContextProvider.tsx"
import {BrowserRouter, Navigate, Route, Routes} from "react-router"
import LoginPage from "./pages/LoginPage.tsx";
import GamesPage from "./pages/GamesPage.tsx";
import SecurityContextProvider from "./context/SecurityContextProvider.tsx";
import {RouteGuard} from "./components/RouteGuard.tsx";
import HomePage from "./pages/HomePage.tsx";
import GameDetailsPage from "./pages/GamePageDetails.tsx";
import PlayerPage from "./pages/PlayerPage.tsx";

const queryClient = new QueryClient()

function App() {

    return (
        <QueryClientProvider client={queryClient}>
            <SecurityContextProvider>
                <BrowserRouter>
                    <Routes>

                        <Route path="/publicpage" element={<LoginPage/>}/>
                        <Route path="/user/game/:gameId" element={<GameDetailsPage/>}/>
                        <Route path="/user/games" element={<GamesPage/>}/>
                        <Route path="/user/home" element={<RouteGuard><HomePage/> </RouteGuard>}/>
                        <Route path="/" element={<Navigate to="/publicpage"/>}/>
                        <Route path="/user/profile/:id" element={<PlayerPage/>}/>

                    </Routes>
                </BrowserRouter>
            </SecurityContextProvider>
        </QueryClientProvider>
    )
}

export default App