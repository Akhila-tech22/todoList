import React, { useEffect, useRef, useState } from 'react'
import './Todolist.css'
import { addTodo, showTodo } from '../../redux_toolkit/todoList'
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';


const Todolist = () => {

  const [select , setSelect] = useState('All')
  const [open , setOpen] = useState(false)
  const option = ['Finished' , 'Unfinished']
  const [input , setInput] = useState('')
  const [check , setCheck] = useState([])
  const dropRef = useRef();
  const dispatch = useDispatch();
  const {todos} = useSelector((state) => state.todoAuth)
  const [addInput, setAddInput] = useState('')
  const [add, setAdd] = useState(false)
  
  // drop click
  useEffect(() => {

    const handleDrp = (e) => {
      if(dropRef.current && !dropRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    addEventListener('mousedown', handleDrp)

    return () => {
      removeEventListener('mousedown', handleDrp)
    }
  }, [])

  //showTodo
  useEffect(() => {
    dispatch(showTodo())
  }, [])

  const handleAdd = async (e) => {
    e.preventDefault();
    if(!addInput) {
      return toast.error("Please add note")
    }
    try{
     const res= await dispatch(addTodo({title : addInput})).unwrap()
      toast.success(res.message)
      setAdd(false)
      setAddInput('')
    }catch(error) {
      toast.error(error || "internal server error")
    }

  }

const handleCheckout = (id) => {
  setCheck((prev) =>
    prev.includes(id)
      ? prev.filter((item) => item !== id)
      : [...prev, id]
  );
};
console.log(todos);
  return (
    <div className="todo">
        <div className="todo-main">
            <h1>TODO LIST</h1>
            <div className="todo-search">
           <i className="fa-solid fa-magnifying-glass"></i>
              <input 
              value={input}
              onChange={(e) =>setInput(e.target.value)}
              />
               <span className="placeholder">Search notes...</span>

            <div 
            ref={dropRef}
            className="todoDrop">
              <button onClick={() => setOpen(!open)}>{select}
              <span><i className="fa fa-caret-down" aria-hidden="true"></i></span>   
              </button>

              {open && (
                <div className='drop'>
                  {option.map(item => (
                    <div key={item}
                    className="drop-item"
                    onClick={() => {setSelect(item), setOpen(false)}}
                    > {item} </div>
                    
                  ))}
                  </div>
              )}
              </div>
              <div className="todo-theme">
              <i className="fa-solid fa-moon"></i>

              </div>
            </div>

            <div className="todo-list">
              <div className="all-list">
                {todos.length > 0 ? (
                todos.map(todo => (
                <div key={todo._id} className='list'>
                  <input 
                  className='list-input'
                  type='checkbox'
                  checked = {check.includes(todo._id)}
                  onChange={() => handleCheckout(todo._id)} />
                  <span>{todo.title}</span>
                   </div>
              ))
            
              ) : (
                <div className="non-list">
                  <p>List is Empty</p>
                </div>
              )}
              </div>
              
              <div className="add-btn" onClick={() => setAdd(!add)}>
                <i className="fa-solid fa-plus"></i>
              </div>

             {add && (
  <div className="modal-overlay" onClick={() => setAdd(false)}>
    
    <div className="add-modal" onClick={(e) => e.stopPropagation()}>
      <h1>New Note</h1>

      <input 
        value={addInput}
        type='text'
        onChange={(e) => setAddInput(e.target.value)}
        placeholder='enter your notes..'
      />

      <div className="modal-btn">
        <button 
          className='cancel-btn' 
          onClick={() => setAdd(false)}
        >
          Cancel
        </button>

        <div 
          className="apply-btn" 
          onClick={handleAdd}
        >
          Apply
        </div>
      </div>
    </div>

  </div>
)}
              
            </div>
        </div>
    </div>
  )
}

export default Todolist