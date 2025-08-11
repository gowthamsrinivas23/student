import React,{useState,useEffect} from 'react';
function name() {
    const [name,setname]=useState('');
    const [rate,setrate]=useState(0);
    const [id,setid]=useState(0);
    const [num,setnum]=useState(0);
    const [total,settot]=useState(0);
    const [quat,setquan]=useState(0);
    

    return(
     <>
      <input
      type="text"
      value={name}
      required
      onChange={(e)=>
        setname(e.target.value)
      }
      className='name'

      />
     </>   
       

    )
    
}
export default name;
