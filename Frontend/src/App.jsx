import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import AdminCreate from "./pages/AdminCreate";
import AdminResponses from "./pages/AdminResponses";
import UserForm from "./pages/UserForm";
import FormsList from "./pages/FormsList";
import AdminForms from "./pages/AdminForms";
import AdminUpdateForm from "./pages/AdminUpdateForm";
import AdminLogin from "./pages/AdminLogin";
import AdminProtectedRoute from "./components/AdminProtectedRoute";
import { AuthProvider } from "./context/AdminAuthContext";

const router = createBrowserRouter([
  {
    path: "/",
    element: <FormsList />,
  },
  {
    path: "/user-forms/:id",
    element: <UserForm />,
  },
  {
    path: "/admin/create",
    element: (
      <AdminProtectedRoute>
        <AdminCreate />
      </AdminProtectedRoute>
    ),
  },
  {
    path: "/admin/login",
    element: <AdminLogin />,
  },
  {
    path: "/admin/forms",
    element: (
      <AdminProtectedRoute>
        <AdminForms />
      </AdminProtectedRoute>
    ),
  },
  {
    path: "/admin/update/:id",
    element: (
      <AdminProtectedRoute>
        <AdminUpdateForm />
      </AdminProtectedRoute>
    ),
  },
  {
    path: "/admin/responses",
    element: (
      <AdminProtectedRoute>
        <AdminResponses />
      </AdminProtectedRoute>
    ),
  },
]);

function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />;
    </AuthProvider>
  );
}

export default App;
