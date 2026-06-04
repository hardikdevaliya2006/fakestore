import {
    BrowserRouter,
    Routes,
    Route,
} from "react-router";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Products from "../pages/Products";
import ProtectedRoute from "../components/ProtectedRoute";
import CreateProduct from "../pages/CreateProduct";
import EditProduct from "../pages/EditProduct";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>

                <Route
                    path="/"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/products"
                    element={
                        <ProtectedRoute>
                            <Products />
                        </ProtectedRoute>
                    }
                />

                <Route path="/products" element={<Products />} />

                <Route
                    path="/products/create"
                    element={<CreateProduct />}
                />

                <Route
                    path="/products/edit/:id"
                    element={<EditProduct />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;