import { useEffect } from 'react'
import './ToDoItem.css'

function ToDoItem(props) {
	return (
		<div className='ToDoItem'>
			<p className='item-name'>{props.name}</p>
			<button className='item-done-btn' onClick={()=>props.DoneItem(props.id)}>✅</button>
			<button className='item-delete-btn' onClick={()=>props.DeleteItem(props.id)}>X</button>
		</div>
	)
}

export default ToDoItem;