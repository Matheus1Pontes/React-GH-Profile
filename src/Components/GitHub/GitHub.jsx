import styled from 'styled-components';

// arranges the repositories in columns that adapt to the available width
const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
    gap: 16px;
`;

// styles each repo card using the current theme color
const Card = styled.div`
    min-height: 110px;
    padding: 18px;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: var(--card);
    color: var(--text);
`;

// this will create a card for each repo publicly available 
function GitHub({ repos }) {
    return (
        <Grid>
            {repos.map(repo => (
            <Card key={repo.id}>
                <h3>{repo.name}</h3>
                <p>Language: {repo.language || 'No language'}</p>
                <a href={repo.html_url} target="_blank" rel="noreferrer">
                View repository
                </a>
            </Card>
            ))}
        </Grid>
    );
}

export default GitHub;