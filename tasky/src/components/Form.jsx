const AddTaskForm = (props) => {

  return (
    <div>
    <form onSubmit={props.submit}>
        <label>
            Team Name:
            <input type ="text" name="name" required value={props.name} onChange={(event) => props.change(event)}/>
        </label>

        <label>
        Type Of Team:
        <select 
            name="typeOfTeam"
            required 
            value={props.typeOfTeam}
            onChange={(event) => props.change(event)}>    
           
            <option value="">Choose a type</option>
            <option value="Art Design">Art Design</option>
            <option value="Level Design">Level Design</option>
            <option value="Game Design">Game Design</option>
        </select>
    </label>

        <input type="submit" value="Submit" />
    </form>
    </div>
  )
};

export default AddTaskForm;
