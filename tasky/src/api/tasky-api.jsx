export const getTeams = async () => {
    const res = await fetch(
        `http://localhost:8080/api/teams`, {
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
    return res.json();
};

export const addTeam = async (data) => {
    const res = await fetch(
        `http://localhost:8080/api/teams`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify(data)
        }
    )
    return res.json();
};

export const deleteTeam = async (id) => {
    const res = await fetch(
        `http://localhost:8080/api/teams/${id}`,
        {
            method: 'DELETE',
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
    return res;
};

export const updateTeam = async (id, data) => {
    const res = await fetch(
        `http://localhost:8080/api/teams/${id}`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify(data)
        }
    )
    return res.json();
};

export const login = async (username, password) => {
    const response = await fetch('http://localhost:8080/api/users', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'post',
        body: JSON.stringify({ username: username, password: password })
    });
    return response.json();
};

export const signup = async (username, password) => {
    const response = await fetch('http://localhost:8080/api/users?action=register', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'post',
        body: JSON.stringify({ username: username, password: password })
    });
    return response.json();
};

export const getTeam = async (id) => {
    const res = await fetch(
        `http://localhost:8080/api/teams/${id}`, {
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
    return res.json();
};