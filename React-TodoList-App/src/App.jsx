import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask } from "./todoSlice";

const App = () => {
  const [txtVal, setTxtVal] = useState("");
  const dispatch = useDispatch();
  const myTask = useSelector((state) => state.mytodo.task);

  const ans = myTask.map((key, index) => {
    return (
      <tr key={key.id}>
        <td style={{padding:"8px", textAlign:"center"}}>{index + 1}</td>
        <td style={{padding:"8px"}}>{key.work}</td>
      </tr>
    );
  });

  return (
    <div style={{width:"500px", margin:"40px auto", fontFamily:"Arial"}}>
      
      <h2 style={{textAlign:"center"}}>My To-Do List</h2>

      <div style={{marginBottom:"15px"}}>
        <input
          type="text"
          value={txtVal}
          onChange={(e)=>setTxtVal(e.target.value)}
          placeholder="Enter task"
          style={{
            padding:"8px",
            width:"70%",
            borderRadius:"4px",
            border:"1px solid #ccc",
            marginRight:"10px"
          }}
        />

        <button
          onClick={()=>{
            dispatch(addTask({id:Date.now(), work:txtVal}))
            setTxtVal("")
          }}
          style={{
            padding:"8px 14px",
            backgroundColor:"#1976d2",
            color:"white",
            border:"none",
            borderRadius:"4px",
            cursor:"pointer"
          }}
        >
          Add
        </button>
      </div>

      <table style={{width:"100%", borderCollapse:"collapse", border:"1px solid #ddd"}}>
        <thead style={{background:"#f2f2f2"}}>
          <tr>
            <th style={{padding:"8px"}}>Sno</th>
            <th style={{padding:"8px"}}>Task</th>
          </tr>
        </thead>
        <tbody>
          {ans}
        </tbody>
      </table>

    </div>
  )
}

export default App;