import React from 'react'
import TodoNav from '../components/TodoNav'
import TodoFooter from '../components/TodoFooter'

export const Layout = ({children}) => {
  return (
    <div>
        <TodoNav/>
        {children}
       <TodoFooter/>


    </div>
  )
}
