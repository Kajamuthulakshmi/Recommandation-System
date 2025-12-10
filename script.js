document.addEventListener('DOMContentLoaded', () => {
    const movies = [
        { title: 'Inception', genres: ['Action', 'Sci-Fi'] },
        { title: 'The Dark Knight', genres: ['Action', 'Drama'] },
        { title: 'Forrest Gump', genres: ['Drama', 'Romance'] },
        { title: 'Toy Story', genres: ['Comedy'] },
        { title: 'The Matrix', genres: ['Action', 'Sci-Fi'] },
        { title: 'Titanic', genres: ['Drama', 'Romance'] },
        { title: 'Superbad', genres: ['Comedy'] },
        { title: 'Interstellar', genres: ['Sci-Fi', 'Drama'] },
        { title: 'The Hangover', genres: ['Comedy'] },
        { title: 'La La Land', genres: ['Romance', 'Drama'] }
    ];

    const preferencesForm = document.getElementById('preferencesForm');
    const recommendationsList = document.getElementById('recommendationsList');

    preferencesForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get selected genres from checkboxes
        const selectedGenres = Array.from(preferencesForm.genre)
            .filter(checkbox => checkbox.checked)
            .map(checkbox => checkbox.value);

        recommendationsList.innerHTML = '';

        if (selectedGenres.length === 0) {
            recommendationsList.innerHTML = '<li>Please select at least one genre.</li>';
            return;
        }

        // Filter movies based on selected genres (content-based filtering)
        const recommendedMovies = movies.filter(movie =>
            movie.genres.some(genre => selectedGenres.includes(genre))
        );

        if (recommendedMovies.length === 0) {
            recommendationsList.innerHTML = '<li>No recommendations for selected genres.</li>';
            return;
        }

        // Display recommendations
        recommendedMovies.forEach(movie => {
            const li = document.createElement('li');
            li.textContent = movie.title + ' (' + movie.genres.join(', ') + ')';
            recommendationsList.appendChild(li);
        });
    });
});
