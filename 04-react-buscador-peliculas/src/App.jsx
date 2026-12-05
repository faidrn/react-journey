import { useState, useEffect, useRef, useCallback } from 'react'
import { useMovies } from './hooks/useMovies'
import { Movies } from './components/Movies'
import debounce from 'just-debounce-it'
import './App.css'


function useSearch () {
  const [search, updateSearch] = useState('')
  const [error, setError] = useState(null)
  const isFirstInput = useRef(true)

  useEffect(() => {
    if (isFirstInput.current) {
      isFirstInput.current = search === ''
      return
    }


    if (search === '') {
      setError('No se puede buscar una película vacía')
      return
    }

    if (search.match(/^\d+$/)) {
      setError('No se puede buscar una película con un número')
      return
    }

    if (search.length < 3) {
      setError('La búsqueda debe tener al menos 3 caracteres')
      return
    }

    setError(null)
  }, [search])

  return { search, updateSearch, error }
}


function App() {
  const [sort, setSort] = useState(false)  // Usamos un estado para manejar la opción de ordenar las películas por titulo
  const { search, updateSearch, error } = useSearch()
  const { movies, loading, getMovies } = useMovies({ search, sort })


  const debouncedGetMOvies = useCallback(
    debounce(search => {
      getMovies({ search })
    }, 300) // 500ms de retardo para evitar llamadas innecesarias a la API mientras el usuario escribe
  ,[])


  const handleSubmit = (event) => {
    event.preventDefault()
    
    getMovies({ search })  
  }

  const handleSort = () => {
    setSort(!sort)  // Cambiamos el estado de sort al hacer clic en el botón
  }

  const handleChange = (event) => {
    const newSearch = event.target.value
    updateSearch(newSearch)
    debouncedGetMOvies(newSearch)  // Llamamos a getMovies cada vez que el usuario escribe en el input
  }

  

  return (
    <div className="page">
      <header>
        <h1>Buscador de películas</h1>
        <form className="form" onSubmit={handleSubmit}>
          <input 
            style={{ 
              border: '1px solid transparent', 
              borderColor: error ? 'red' : 'transparent'
            }} value={search} onChange={handleChange} name="query" placeholder="Avengers, Star wars, The Matrix..." 
          />
          <input type="checkbox" onChange={handleSort} checked={sort} />
          <button type="submit">Buscar</button>
        </form>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </header>

      <main>
        {
          loading ? <p>Cargando...</p> : <Movies movies={movies} />
        }
       
      </main>
    </div>
  )
}

export default App
