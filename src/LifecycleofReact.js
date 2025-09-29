//Component Null Cycle [class:(initialization,update,remove)]
import React, { Component } from 'react'

export class LifecycleofReact extends Component {
    constructor(){
        super();
        this.state={
         value:0
        }
    }
    //Initialization
    componentDidMount(){
        console.log("React Component Initialized");
         }
    //Upadate
    componentDidUpdate(){
        console.log("React Component Updated");
    }

    //Remove
    componentWillUnmount(){
        console.log("Remove the DOM");
    }


   
  render() {
    return (
      <div>
        <h1>{this.state.value}</h1>
        <button onClick={()=>this.setState({value:this.state.value+1})}>Increment</button>
         
    </div>
    )
  }
}

export default LifecycleofReact

