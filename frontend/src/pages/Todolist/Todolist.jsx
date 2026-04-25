import React, { useEffect, useRef, useState } from 'react'
import './Todolist.css'
import { addTodo, handleTick, showTodo, updateTodo , updateTheme, deleteTodo} from '../../redux_toolkit/todoList'
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { useMemo } from 'react';
import Swal from 'sweetalert2';
import { logout } from "../../redux_toolkit/userAuth";
import { useNavigate } from 'react-router-dom';



const Todolist = () => {
  
  const [select , setSelect] = useState('All')
  const [open , setOpen] = useState(false)
  const option = ['All', 'Finished' , 'Unfinished']
  const [input , setInput] = useState('')
  const [check , setCheck] = useState([])
  const dropRef = useRef();
  const dispatch = useDispatch();
  const {todos,theme} = useSelector((state) => state.todoAuth)
  const [addInput, setAddInput] = useState('')
  const [add, setAdd] = useState(false)
  const [editModal , seteditModal] = useState(false)
  const [editData, setEditData] = useState([])
  const [editInput , setEditInput] = useState('')
  const navigate = useNavigate();
  
  
useEffect(() => {
  const handleDrp = (e) => {
    if(dropRef.current && !dropRef.current.contains(e.target)) {
      setOpen(false)
    }
  }
  document.addEventListener('click', handleDrp)  
  return () => {
    document.removeEventListener('click', handleDrp)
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
   dispatch(handleTick(id))
};

const handleDropdown = (item) => {
 
  setSelect(item);
  setOpen(false);
};

const filteredTodos = useMemo(() => {
  return todos.filter(todo => {
    const matchesSearch = todo.title.toLowerCase().includes(input.toLowerCase());
    if (select === 'Finished') return todo.completed && matchesSearch;
    if (select === 'Unfinished') return !todo.completed && matchesSearch;
    return matchesSearch;
  });
}, [todos, select, input]);


const handleEdit = async (e) => {
  e.preventDefault();

  if (!editData) {
    toast.error("Data Missing!");
    return;
  }

  try {
    const res = await dispatch(
      updateTodo({
        title: editInput,
        id: editData._id
      })
    ).unwrap();

    toast.success("Updated Successfully");

    seteditModal(false);
    setEditData(null);
    setEditInput('');

  } catch (err) {
    toast.error(err || "Update failed");
  }
};

const handleTheme = () => {
  const currentTheme = theme === 'dark' ? 'light' : 'dark';
   dispatch(updateTheme(currentTheme))
}

useEffect(() => {
  document.body.className = theme;
}, [theme]);


  const handleDelete = (id) => {
    Swal.fire({
    title: 'Are you sure?',
    text: "Do you want to delete note?",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Yes, delete it!',
  }).then((result) => {
   if (result.isConfirmed) {
  dispatch(deleteTodo(id))
    .unwrap()
    .then(() => {
      toast.success("Note deleted Successfully")
    })
    .catch((err) => {
      toast.error(err)
    });
}
  });
  }

  const handleLogout = () => {
  Swal.fire({
    title: 'Are you sure?',
    text: "Do you want logout?",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Yes, logout!',
  }).then((result) => {
    if (result.isConfirmed) {
      dispatch(logout()); 
      navigate('/login')
      toast.success("Logged out successfully");
    }
  });
}

  return (
    <div className="todo-back">
       <div className="todo">
        <div className="todo-main">
            <h1>TODO LIST</h1>
            <div className="todo-search">
           <i className="fa-solid fa-magnifying-glass"></i>
              <input 
              value={input}
              placeholder='Search notes'
              onChange={(e) =>setInput(e.target.value)}
              />
              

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
onClick={() => 
  handleDropdown(item)
}> {item} </div>
                    
                  ))}
                  </div>
              )}
              </div>
              <div className="todo-theme" onClick={handleTheme}>
              <i className="fa-solid fa-moon"></i>

              </div>

              <div className="logout" onClick={handleLogout}><span className='logout-btn'>Logout</span></div>
            </div>

            <div className="todo-list">
              <div className="all-list">
                {filteredTodos.length > 0 ? (
                filteredTodos.map(todo => (
                <div key={todo._id + todo.completed}  className='list'>
                 <input 
  className='list-input'
  type='checkbox'
  checked={todo.completed}
  onChange={(e) => {
   
    handleCheckout(todo._id.toString())
  }} 
/>
                 <span className={todo.completed ? "strike" : ""}>
                  {todo.title}
                </span>

                <div className="parent">
                  <small className="editBtn" onClick={() =>{ seteditModal(!editModal), setEditData(todo) , setEditInput(todo.title)}}>Edit</small>
                  <small className='deleteBtn' onClick={() => handleDelete(todo._id)}>Delete</small>
                </div>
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


{editModal && (
  <div className="modal-overlay">
  <div className="add-modal">
    <h1>Edit Modal</h1>
    <input 
    type='text'
    value={editInput}
    onChange={(e) => setEditInput(e.target.value)}  />

    <div className="modal-btn">
      <button className='cancel-btn' onClick={() => seteditModal(false)}>Cancel</button>
      <button className='apply-btn' onClick={handleEdit}>Edit</button>
    </div>

  </div>
</div>
)


}
              
            </div>
        </div>
    </div>
  
    </div>
  )
}

export default Todolist