import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App.jsx';

const originalFetch = global.fetch;

// restores original fetch AFTER EACH test so mocks do not affect other tests
afterEach(() => {
  global.fetch = originalFetch;
})

test('loads GitHub data and changes color of background', async () => {
  // replace fetch with predictable responses so the test does not call GitHub
  global.fetch = jest.fn(async url => ({
    ok: true,
    json: async () => {
      // return a repository when the app requests the repos endpoint
      if (url.includes('/repos')) {
        return [{
          id: 1,
          name: 'my-project',
          language: 'JavaScript',
          html_url: 'https://github.com/Matheus1Pontes/my-project',
        }];
      }

      // Return profile data for the user endpoint
      return {
        name: 'Matheus Pontes',
        login: 'Matheus1Pontes',
        avatar_url: 'https://example.com/avatar.png',
        followers: 5,
        following: 3,
        public_repos: 1,
      };
    },
  }));

  // render the app so its components and data requests run
  render(<App />);

  const colorInput = screen.getByLabelText(/Background/i);
  
  // wait for the fetched profile name to appear
  expect(
    await screen.findByRole('heading', { name: 'Matheus Pontes' }))
    .toBeInTheDocument();
  
  // check that the repository name appears
  expect(screen.getByRole('heading', { name: 'my-project' }))
  .toBeInTheDocument();
  
  // this simulates the selection of red 
  fireEvent.input(colorInput, {
    target: { value: '#ff0000' },
  });

  // check that the color input updated the page's CSS
  expect(document.body.style.getPropertyValue('--page')).toBe('#ff0000');

  
  /* fireEvent.click(screen.getByRole('button', { name: 'Dark mode' }));

  expect(screen.getByRole('button', { name: 'Light mode' }))
  .toBeInTheDocument(); */

});

