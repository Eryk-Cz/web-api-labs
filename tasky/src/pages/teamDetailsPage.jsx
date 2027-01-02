import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getTeam } from "../api/tasky-api";
import { Container, Typography, Card, CardContent } from "@mui/material";

const TeamDetailsPage = () => {
  const { id } = useParams();
  const [team, setTeam] = useState(null);

  useEffect(() => {
    getTeam(id).then(team => {
      setTeam(team);
    });
  }, [id]);

  if (!team?.employees) return <Typography align="center">Loading...</Typography>;

    return (
    <Container maxWidth="sm">
      <Link to="/tasks">Back to teams</Link>

      <Typography variant="h4">{team.name}</Typography>
      <Typography>Type: {team.typeOfTeam}</Typography>
      <Typography>Created: {new Date(team.createdAt).toLocaleDateString()}</Typography>

      <Typography variant="h5" sx={{ mt: 3 }}>
        Employees ({team.employees.length})
      </Typography>

      {team.employees.map((employee) => (
        <Card key={employee.employeeNum} variant="outlined" sx={{ mt: 2, p: 0 }}>
          <CardContent>
            <Typography variant="h6">
              {employee.firstName} {employee.lastName}
            </Typography>
            <Typography>Number: {employee.employeeNum}</Typography>
            <Typography>Email: {employee.email}</Typography>
            <Typography>Phone: {employee.phoneNum}</Typography>
            <Typography>Address: {employee.address}</Typography>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
};

export default TeamDetailsPage;