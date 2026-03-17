import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { Navigate } from 'react-router-dom';
import SiteLayout from './components/layout/SiteLayout';
import Home from './pages/Home';
import Rooms from './pages/Rooms';
import Gallery from './pages/Gallery';
import Location from './pages/Location';
import Contact from './pages/Contact';

function App() {
    return (
        <QueryClientProvider client={queryClientInstance}>
            <Router>
                <Routes>
                    <Route element={<SiteLayout />}>
                        <Route path="/" element={<Navigate to="/Home" replace />} />
                        <Route path="/Home" element={<Home />} />
                        <Route path="/Rooms" element={<Rooms />} />
                        <Route path="/Gallery" element={<Gallery />} />
                        <Route path="/Location" element={<Location />} />
                        <Route path="/Contact" element={<Contact />} />
                    </Route>
                    <Route path="*" element={<PageNotFound />} />
                </Routes>
            </Router>
            <Toaster />
        </QueryClientProvider>
    )
}

export default App