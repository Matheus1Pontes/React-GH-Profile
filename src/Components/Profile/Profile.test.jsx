import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Profile from './Profile.jsx';

test('displays the GitHub user information', () => {
  // sample user data passed to Profile
  const user = {
    name: 'Matheus Pontes',
    login: 'Matheus1Pontes',
    avatar_url: 'https://example.com/avatar.png',
    bio: 'Developer',
    followers: 5,
    following: 3,
  };

  // renders Profile using the sample user
  render(<Profile user={user} />);

  // checks that the user's name appears as a heading
  expect(screen.getByRole('heading', { name: 'Matheus Pontes' }))
  .toBeInTheDocument();

  // checks the avatar's name and image URL
  expect(screen.getByRole('img', { name: 'Matheus1Pontes' }))
  .toHaveAttribute('src', user.avatar_url);


  // checks the bio and follower count appear
  expect(screen.getByText('Bio: Developer')).toBeInTheDocument();

  expect(screen.getByText('Followers: 5')).toBeInTheDocument();
});