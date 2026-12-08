import styled from "styled-components";

// places the avatar and profile details in a row
// flex-wrap lets them move onto another line on narrow screens
const ProfileRow = styled.div`
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 24px;
`;

// gives the profile image a fixed size and makes it round
const Avatar = styled.img`
    width: 150px;
    height: 150px;
    border-radius: 50%
`;

// displays follower and following count with space between them
const Stats = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
`;

// will display details from the GitHub user object
function Profile({ user }) {
    return (
        <ProfileRow>
            <Avatar src={user.avatar_url} alt={user.login} />
            <>
                <h1>{user.name}</h1>
                <p>Username: {user.login}</p>
                <p>Bio: {user.bio}</p>

                <Stats>
                    <p>Followers: {user.followers}</p>
                    <p>Following: {user.following}</p>
                </Stats>            
            </>
        </ProfileRow>
    );
}

export default Profile;