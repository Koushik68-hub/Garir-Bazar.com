import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid';

const todos = [
    {
      id : uuidv4(),
      title: "todo1",
      desc: "todo1 description1"
    },
    {
      id : uuidv4(),
      title: "todo2",
      desc: "todo2 description2"
    },
    {
      id : uuidv4(),
      title: "todo3",
      desc: "todo3 description3"
    },
    {
      id : uuidv4() ,
      title: "todo4",
      desc: "todo4 description4"
    },
  ];             


const List = () => {
    return (
        <div>
            {todos.map((todo)=> {
              const {id, title, desc} = todo;
                return( <div key={id}>
                   <h1>{title}</h1> 
                   <p>{desc}</p>
                </div>
                );
            })}
        </div>
    )
}

export default List