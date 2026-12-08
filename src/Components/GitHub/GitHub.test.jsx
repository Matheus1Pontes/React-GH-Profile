import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import GitHub from './GitHub.jsx';

test('displays repository names, languages, and links', () => {
  // sample repo used as props for the test
  const repos = [
    {
      id: 1,
      name: 'react-project',
      language: 'JavaScript',
      html_url: 'https://github.com/example/react-project',
    },
    {
      id: 2,
      name: 'notes',
      language: null,
      html_url: 'https://github.com/example/notes',
    },
  ];

  // renders the component with sample repo
  render(<GitHub repos={repos} />);

  // checks that the first repo name appears
  expect(screen.getByRole('heading', { name: 'react-project' }))
  .toBeInTheDocument();

  // checks that a language appears
  expect(screen.getByText('Language: JavaScript'))
  .toBeInTheDocument();

  // will also check for a fallback, in case no language is specificed for the repo
  expect(screen.getByText('Language: No language'))
  .toBeInTheDocument();

  // checks if the first repo link has the correct URL
  expect(screen.getAllByRole('link', { name: 'View repository' })[0])
  .toHaveAttribute('href', repos[0].html_url);
});
