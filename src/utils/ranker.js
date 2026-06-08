export function processGithubData(profile, repos) {
  let totalStars = 0;
  let totalForks = 0;
  const languageMap = {};
  
  const processedRepos = repos.map(repo => {
    totalStars += repo.stargazers_count || 0;
    totalForks += repo.forks_count || 0;
    
    if (repo.language) {
      languageMap[repo.language] = (languageMap[repo.language] || 0) + 1;
    }
    
    // Scoring engine logic
    let score = 0;
    score += (repo.stargazers_count || 0) * 4;
    score += (repo.forks_count || 0) * 2;
    if (repo.description && repo.description.length > 30) score += 5;
    if (repo.homepage) score += 5;
    if (repo.topics && repo.topics.length > 0) score += repo.topics.length * 2;
    
    const daysSinceUpdate = (new Date() - new Date(repo.updated_at)) / (1000 * 60 * 60 * 24);
    if (daysSinceUpdate < 30) score += 15;
    else if (daysSinceUpdate < 90) score += 10;
    
    return {
      name: repo.name,
      description: repo.description || 'No description provided.',
      language: repo.language || 'Markdown/Other',
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      createdAt: repo.created_at,
      updatedAt: repo.updated_at,
      url: repo.html_url,
      topics: repo.topics || [],
      score
    };
  });

  // Sort by calculated score descending
  const rankedRepos = [...processedRepos].sort((a, b) => b.score - a.score);
  
  // Calculate top languages by percentage weight
  const totalLanguages = Object.values(languageMap).reduce((a, b) => a + b, 0);
  const languagesParsed = Object.keys(languageMap).map(lang => ({
    name: lang,
    value: parseFloat(((languageMap[lang] / totalLanguages) * 100).toFixed(1))
  })).sort((a, b) => b.value - a.value);

  return {
    totalStars,
    totalForks,
    languageDistribution: languagesParsed,
    topRepositories: rankedRepos.slice(0, 5),
    interestingRepositories: rankedRepos.filter(r => r.score > 10).slice(0, 3),
    rawTimeline: repos.map(r => ({ name: r.name, date: r.created_at.split('T')[0], stars: r.stargazers_count })).sort((a,b) => new Date(a.date) - new Date(b.date))
  };
}