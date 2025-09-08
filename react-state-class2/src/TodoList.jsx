import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
export default function TodoList() {
  let [tasks, setTasks] = useState([
    { task: "Sample Task", id: uuidv4(), isDone: false },
  ]);
  let [newTodo, setNewTodo] = useState("");

  let addNewTask = () => {
    setTasks((PrevTasks) => {
      return [...PrevTasks, { task: newTodo, id: uuidv4(), isDone: false }];
    });
    setNewTodo("");
  };

  let updateTodoValue = (event) => {
    setNewTodo(event.target.value);
  };

  let deleteTodo = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  // let upperCaseAll = () => {
  //   setTasks((prevTasks) =>
  //     prevTasks.map((task) => {
  //       return {
  //         ...task,
  //         task: task.task.toUpperCase(),
  //       };
  //     })
  //   );
  // };

  let markAllDone = () => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        return {
          ...task,
          isDone: true,
        };
      })
    );
  };

  // let toUpperCaseOne = (id) => {
  //   setTasks((prevTasks) =>
  //     prevTasks.map((task) => {
  //       if (task.id === id) {
  //         return {
  //           ...task,
  //           task: task.task.toUpperCase(),
  //         };
  //       } else {
  //         return task;
  //       }
  //     })
  //   );
  // };

  let markAsDone = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id === id) {
          return {
            ...task,
            isDone: true,
          };
        } else {
          return task;
        }
      })
    );
  };

  return (
    <div>
      <input
        placeholder="Add a task"
        value={newTodo}
        onChange={updateTodoValue}
      />
      <br></br>
      <br></br>
      <button onClick={addNewTask}>Add Task</button>
      <br></br>
      <br></br>
      <hr />
      <h4>Task Todo</h4>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <hr />
            <span
              style={task.isDone ? { textDecorationLine: "line-through" } : {}}
            >
              {task.task}
            </span>
            &nbsp; &nbsp;
            <button onClick={() => deleteTodo(task.id)}>Delete</button>
            &nbsp; &nbsp;
            <button onClick={() => markAsDone(task.id)}>Mark As Done</button>
          </li>
        ))}
      </ul>
      <br></br>
      <button onClick={markAllDone}>Mark All As Done</button>
    </div>
  );
}
