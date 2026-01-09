// import React from 'react'
// import Nameform from './components/nameform'
// import Counter from './components/counter'
// import Showhidetext from './components/Showhidetext'
// import Timer from './components/Timer'
// import Products from './components/Products'
// import Todos from './components/Todos'
// import TodoFooter from './components/TodoFooter'
// import TodoNav from './components/TodoNav'
// import { Layout } from './Layout/Layout'
// import Form from './components/Form'
import RegistrationForm from './components/RegistrationForm'
// import LoginForm from './components/LoginForm'

import { BrowserRouter, Routes, Route } from "react-router-dom"
import ViewCrudData from './components/ViewCrudData'
// import ResponsiveNav from './components/ResponsiveNav'
// import Navbar from './components/NavBar'

const App = () => {
  return (
    <div>
      {/* <Form /> */}

      {/* <Nameform/>
      <Counter/> */}
      {/* <Showhidetext/> */}
      {/* <Timer/> */}

      {/* <Products /> */}
      <BrowserRouter>
        {/* <Layout> */}
        <Routes>
          <Route path='/view' element={<ViewCrudData />} />
          {/* <Route path='/todo' element={<Todos />} />
            <Route path='/' element={<Todos />} /> */}


        </Routes>
        {/* </Layout> */}
      </BrowserRouter>


      {/* <Todos/> */}

      <RegistrationForm />

      {/* <LoginForm /> */}

      {/* <ResponsiveNav /> */}
      {/* <Navbar /> */}
    </div>
  )
}

export default App