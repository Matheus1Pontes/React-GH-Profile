import api from '../../Services/api.js';
import { useState, useEffect } from 'react';
import Layout from '../Layout/Layout.jsx';
import Profile from '../Profile/Profile.jsx';
import GitHub from '../GitHub/GitHub.jsx';


function GitHubProvider() {
    // store the profile, repo, and any request error
    const [user, setUser] = useState(null);
    const [repos, setRepos] = useState([]);
    const [error, setError] = useState('');

    // load  GitHub data when this component appears
    useEffect(() => {
        async function loadGitHub() {
            try {
                // request the profile and repo
                const userReponse = await api.get('/users/Matheus1Pontes');
                const reposReponse = await api.get('/users/Matheus1Pontes/repos');

                // save the data, which renders component again
                setUser(userReponse.data);
                setRepos(reposReponse.data);
            } catch (error) {
                // save error so it can be shown on page
                setError(error.message);
            }
        }
        loadGitHub();
    }, []); // empty array means that this will run on MOUNT

    // show an error if either of the requests fails
    if (error) return <p>Could not load GitHub data: {error}</p>;

    // will show loading until the profile arrives
    if (!user) return <p>Loading...</p>;

    // displays the profile and repo inside the page layout
    return (
        <Layout>
            <Profile user={user} />
            <GitHub repos={repos} />
        </Layout>
    );
}

export default GitHubProvider;