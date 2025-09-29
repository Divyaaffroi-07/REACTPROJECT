import React from 'react'
import { Provider } from 'react-redux'
import store from './CreateStore'
import Ui from './Ui'

const Root = () => {

  return (
    <Provider store={store}>

   <Ui/>   
   
       </Provider>
  )
}

export default Root
