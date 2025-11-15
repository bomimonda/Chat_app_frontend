import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Store from './Slice.jsx'
import { Provider } from 'react-redux'

import { ToastContainer } from 'react-toastify'
createRoot(document.getElementById('root')).render(
  <>
    <>
     <Provider store={Store}>


  <ToastContainer
 position="top-right"
 autoClose={1000}
 hideProgressBar={false}
 newestOnTop={false}
 closeOnClick={false}
 rtl={false}
 pauseOnFocusLoss
 draggable
 pauseOnHover
 theme="light"

 />

     <App/>
     </Provider>
    
    </>
  </>,
)



//  <ToastContainer
// position="top-right"
// autoClose={1000}
// hideProgressBar={false}
// newestOnTop={false}
// closeOnClick={false}
// rtl={false}
// pauseOnFocusLoss
// draggable
// pauseOnHover
// theme="light"

// />