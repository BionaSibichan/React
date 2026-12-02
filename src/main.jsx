import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import UserContext from './UserContent.jsx'
import {ThemeProvider} from './ThemeContext.jsx'
import {Provider} from 'react-redux'
import {store} from './store.js'
import './App.css'


createRoot(document.getElementById('root')).render(
    <StrictMode>
    <BrowserRouter>
    <UserContext.Provider value={"Biona"}>
        <ThemeProvider>
            <Provider store={store}>
            <App/>
            </Provider>
        </ThemeProvider>
   </UserContext.Provider>
  </BrowserRouter>
 </StrictMode>

)
