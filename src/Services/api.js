// an API helper for requests to GitHub
const api = {
  async get(path) {
    // add the supplied path to GitHub's API URL and wait for response
    const response = await fetch(`https://api.github.com${path}`);

    // turn an unsuccessful HTTP response into an error the caller can catch
    if (!response.ok) {
      throw new Error(`GitHub API: ${response.status}`);
    }

    // read the JSON and return it in a data property
    return { data: await response.json() };
  }
};

export default api;