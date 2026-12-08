import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Layout from './Layout.jsx';

test('renders its content inside the page area', () => {
  // renders Layout with a heading passed in at its children
  // container is the DOM element React Testing Library renders into
  const { container } = render(
  <Layout>
    <h1>My profile</h1>
  </Layout>
  );

  // the first child is Layout's styled Page 
  // check that it contains the heading passed to Layout
  expect(container.firstChild).toContainElement(
    screen.getByRole('heading', { name: 'My profile' })
  )
});
