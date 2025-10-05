import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import { useContext } from "react";

import Login from "./pages/Login";
import Genres from "./pages/Genres";
import Directors from "./pages/Directors";
import Productions from "./pages/Productions";
import Types from "./pages/Types";
import Media from "./pages/Media";
import Layout from "./components/Layout";

function PrivateRoute({ children }) {
  const { user } = useContext(AuthContext);
  return user ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route
            path="/genres"
            element={
              <PrivateRoute>
                <Layout><Genres /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/directors"
            element={
              <PrivateRoute>
                <Layout><Directors /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/productions"
            element={
              <PrivateRoute>
                <Layout><Productions /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/types"
            element={
              <PrivateRoute>
                <Layout><Types /></Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/media"
            element={
              <PrivateRoute>
                <Layout><Media /></Layout>
              </PrivateRoute>
            }
          />

          {/* Redirigir por defecto */}
          <Route path="*" element={<Navigate to="/genres" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
