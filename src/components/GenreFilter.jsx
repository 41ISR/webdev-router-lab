import { useSearchParams } from 'react-router-dom'

export default function GenreFilter({ genres }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeGenre = searchParams.get('genre') || ''

  function handleSelect(genreId) {
    if (genreId) {
      setSearchParams({ genre: genreId })
    } else {
      setSearchParams({})
    }
  }

  return (
    <div className="genres">
      {genres.map((genre) => {
        const isActive = (genre.id || '') === activeGenre
        return (
          <button
            key={genre.id || 'all'}
            type="button"
            className={'genre-btn' + (isActive ? ' active' : '')}
            onClick={() => handleSelect(genre.id)}
          >
            {genre.label}
          </button>
        )
      })}
    </div>
  )
}
