import Task from '../components/Task';
import AddTaskForm from '../components/Form';
import { useState, useEffect } from 'react';
import { getTeams, addTeam, deleteTeam, updateTeam } from "../api/tasky-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function TasksPage() {

  const [teamState, setTeamState] = useState({ teams: [] });

  useEffect(() => {
    getTeams().then(teams => {
      setTeamState({ teams: teams });
    });
  }, []);

  const [formState, setFormState] = useState({
    name: "",
    typeOfTeam: ""
  });

  // The id of the team being edited, or null when adding a new one
  const [editingId, setEditingId] = useState(null);

  //My Addition
  const [filter, setFilter] = useState("");

  const resetForm = () => {
    setEditingId(null);
    setFormState({ name: "", typeOfTeam: "" });
  }

  const editHandler = (teamIndex) => {
    const team = teamState.teams[teamIndex];
    setEditingId(team._id);
    setFormState({ name: team.name, typeOfTeam: team.typeOfTeam });
  }

  const deleteHandler = (teamIndex) => {
    const teams = [...teamState.teams];
    const id = teams[teamIndex]._id;
    teams.splice(teamIndex, 1);
    deleteTeam(id);
    setTeamState({ teams });
    if (id === editingId) resetForm();
  }

  const formChangeHandler = (event) => {
    let form = { ...formState };

    switch (event.target.name) {
      case "name":
        form.name = event.target.value;
        break;
      case "typeOfTeam":
        form.typeOfTeam = event.target.value;
        break;
      default:
        form = formState;
    }
    setFormState(form);
  }

  const formSubmitHandler = async (event) => {
    event.preventDefault();
    const teams = [...teamState.teams];
    const form = { ...formState };

    if (editingId) {
      const updatedTeam = await updateTeam(editingId, form);
      const index = teams.findIndex(team => team._id === editingId);
      teams[index] = updatedTeam;
    } else {
      const newTeam = await addTeam(form);
      teams.push(newTeam);
    }

    setTeamState({ teams });
    resetForm();
  }

  return (

    
    
    <>
        <Container maxWidth="xs">
        <label>
        Filter by type:
        <select value={filter} onChange={(event) => setFilter(event.target.value)}>
            <option value="">All teams</option>
            <option value="Art Design">Art Design</option>
            <option value="Level Design">Level Design</option>
            <option value="Game Design">Game Design</option>
        </select>
        </label>
      </Container>
      {/* Team Card Grid */}
      <Container maxWidth="md" component="main">
        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center"
          }}
        >
          {teamState.teams.map((team, index) => (
            (filter === "" || team.typeOfTeam === filter) && (
            <Task
              key={team._id}
              id={team._id}
              name={team.name}
              typeOfTeam={team.typeOfTeam}
              employees={team.employees}
              editTeam={() => editHandler(index)}
              deleteTeam={() => deleteHandler(index)}
            />
            )
          ))}
        </Grid>
      </Container>
      {/* End Team Card Grid */}

      {/* Footer - Team Form */}
      <Container
        component="footer"
        sx={{
          borderTop: (theme) => `1px solid ${theme.palette.divider}`,
          my: 6,
          py: 6,
        }}
      >
        <Grid container sx={{
          justifyContent: "center"
        }}>
          <AddTaskForm
            submit={formSubmitHandler}
            change={formChangeHandler}
            name={formState.name}
            typeOfTeam={formState.typeOfTeam}
            editing={editingId !== null}
          />
        </Grid>
      </Container>
      {/* End Footer */}

    </>
  );
}

export default TasksPage;