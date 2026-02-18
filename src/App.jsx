import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import Company from './Components/Company'

import ResearchAI from './Components/ResearchAI'
import Careers from './Components/Careers'
import Contact from './Components/Contact'
import PrivacyPolicy from './Components/PrivacyPolicy'
import TermsOfUse from './Components/TermsOfUse'
import DataHandlingSecurity from './Components/DataHandlingSecurity'
import CookiesNotice from './Components/CookiesNotice'
import Products from './Components/Products'
import SolutionsServices from './Components/SolutionsServices'

const App = () => {
  const router= createBrowserRouter([
    {
    path: '/',
    element: <AppLayout/>,
    errorElement: <ErrorPage/>,
    children:[
      {
        path:'/',
        element: <Home/>
      },
      {
        path:'/company',
        element: <Company/>
      },
      {
        path:'/products',
        element: <Products/>
      },
      {
        path:'/solutions-services',
        element: <SolutionsServices/>
      },
      {
        path:'/research-ai',
        element: <ResearchAI/>
      },
      {
        path:'/careers',
        element: <Careers/>
      },
      {
        path:'/contact',
        element: <Contact/>
      },
      {
        path:'/privacy-policy',
        element: <PrivacyPolicy/>
      },
      {
        path:'/terms-of-use',
        element: <TermsOfUse/>
      },
      {
        path:'/data-handling-security',
        element: <DataHandlingSecurity/>
      },
      {
        path:'/cookies-notice',
        element: <CookiesNotice/>
      },
    ]
    }

  ])
  return (
    <div>
     <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App