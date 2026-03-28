import Counter from './Counter';
import './App.css'

function App() {


  function handleClick(){
    alert("I am Clciked!!!")
  }

  const handleAdd=(num)=>{
    const result=num+5;
    alert(result)
  }

  return (
    
     <>


     <div>
          <h1>Get started</h1>

  <Counter></Counter>

          
        </div>
       
      <button onClick={handleClick}>Click Me</button>
      <button onClick={()=>handleAdd(10)}>Click Me2</button>
      
      </> 
       
        

      
  )
}

export default App
