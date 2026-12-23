// Runs before the first paint so a saved light theme does not flash black.
try {
	if (localStorage.getItem('theme') === 'light') document.documentElement.dataset.theme = 'light';
} catch {
	// Storage can be blocked: keep the default dark theme.
}
