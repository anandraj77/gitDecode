export async function fetchGithubProfileData(username) {
  const token = import.meta.env.VITE_GITHUB_TOKEN;
  const headers = {};
  if (token) {
    headers['Authorization'] = `token ${token}`;
  }

  // Fetch Core Profile
  const profileResponse = await fetch(`https://api.github.com/users/${username}`, { headers });
  if (!profileResponse.ok) {
    if (profileResponse.status === 404) throw new Error('GitHub profile directory location not found.');
    if (profileResponse.status === 403) throw new Error('GitHub API rate margin exceeded. Provide token.');
    throw new Error('Failed to retrieve GitHub user metadata.');
  }
  const profileData = await profileResponse.json();

  // Fetch Public Repositories (Up to 100 maximum for analysis density)
  const reposResponse = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, { headers });
  if (!reposResponse.ok) throw new Error('Failed to retrieve repository manifests.');
  const reposData = await reposResponse.json();

  return {
    profile: {
      name: profileData.name || profileData.login,
      username: profileData.login,
      bio: profileData.bio || 'Biographical data unprovided.',
      location: profileData.location || 'Remote / Unspecified',
      avatar: profileData.avatar_url,
      followers: profileData.followers,
      following: profileData.following,
      publicReposCount: profileData.public_repos
    },
    repos: reposData
  };
}