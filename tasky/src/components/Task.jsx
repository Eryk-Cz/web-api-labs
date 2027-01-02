import { Link } from "react-router";

const Task = (props) => {
    
    const typeStyles = {
        'Art Design': {
            backgroundColor: 'darkgreen',
            color: 'white',
            padding: '5px 10px',
            borderRadius: '5px',
            display: 'inline-block',
            fontWeight: 'bold',
        },

        'Level Design': {
            backgroundColor: 'darkorange',
            color: 'white',
            padding: '5px 10px',
            borderRadius: '5px',
            display: 'inline-block',
            fontWeight: 'bold',
        },

        'Game Design': {
            backgroundColor: 'red',
            color: 'white',
            padding: '5px 10px',
            borderRadius: '5px',
            display: 'inline-block',
            fontWeight: 'bold',
        },
    };

    return (
        <div className="card" style={{backgroundColor: '#5bb4c4'}}>
        <p className="title">
            <Link to={`/tasks/${props.id}`} style={{ color: 'white' }}>{props.name}</Link>
        </p>
        <p className="priority" style={typeStyles[props.typeOfTeam] || {}}>
            {props.typeOfTeam}
        </p>
        {props.employees.map((employee) => (
            <p className="description" key={employee.employeeNum} style={{ margin: 0 }}>
                {employee.firstName} {employee.lastName}
            </p>
        ))}
        <button onClick={props.editTeam} className="doneButton">Edit</button>
        <button className="deleteButton" onClick={props.deleteTeam}> Delete </button>

        </div>
    )
}

export default Task;
