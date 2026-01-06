import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GlobalStyles } from './styles/GlobalStyles.js'
import { RouterProvider } from 'react-router-dom'// importando o RouterProvider do react-router-dom para fornecer as rotas da aplicação
import router from './routes.jsx' // importando as rotas da aplicação criadas em route.jsx


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GlobalStyles />
    <RouterProvider router={router} /> 
  </StrictMode>
)
;