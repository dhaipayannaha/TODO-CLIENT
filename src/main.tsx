import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'react-toastify/dist/ReactToastify.css'
import TodosProvider from './Store/TodosProvider.tsx'
import { RouterProvider } from "react-router/dom";
import router from './router/router.tsx'
import { ToastContainer } from 'react-toastify'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TodosProvider>
      <RouterProvider router={router} />
      <ToastContainer />
    </TodosProvider>
  </StrictMode>,
)
