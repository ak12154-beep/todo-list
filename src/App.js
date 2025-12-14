import { useEffect, useState } from 'react'
import './App.css'
import ToDoItem from './Components/ToDoItem/ToDoItem.jsx'


function App() {
	const [tasks, setTasks] = useState([])
	const [name, setName] = useState('')
	const [id, setID] = useState(0)


	const NewID = ()=>{
		setID((id)=>++id)
	}

	useEffect(()=> {
		console.log('tasks list updated: ', tasks)
		NewID()
	}, [tasks])
	
	const AddTask = () => {
		setTasks(prev => [...prev, {id:id, name:name}])
		setName("")
	}

	const DeleteItem = (id) => {
		setTasks(prev => prev.filter(task=>task.id!==id))
	}

	const DoneItem = (id) => {
		
		console.log('Done item with id: ', id)
	}


	return (
	<div className="App">
		<div className='app-input-container'>
			<input type="text" className='app-input-field' placeholder='Enter the task' value={name} onChange={e=>setName(e.target.value)} />
			<button className='app-add-btn' onClick={AddTask}>Add</button>
		</div>
		<div app-tasks-list>
			{tasks.map(task => (
				<ToDoItem
				key={task.id}
				id={task.id}
				name={task.name}
				DeleteItem = {DeleteItem}
				DoneItem = {DoneItem}
				/>
			))}

		</div>
    </div>
  );
}

export default App;
