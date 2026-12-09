import React, { useState } from 'react'
import NavBar from './components/NavBar'
import MovieList from './components/MovieList'
import { moviesData } from './Data'
import AddMovie from './components/AddMovie'
import FilterMovie from './components/FilterMovie'

const App = () => {
  const [movies, setMovies] = useState(moviesData)

  const [filterTitle, setFilterTitle] = useState('')
  const [filterRate, setFilterRate] = useState(0)
  

  const add = (newMovie) => {
    setMovies([newMovie, ...movies])
  }
  
  return (
    <div>
      <NavBar />
      <AddMovie add={add} />
      <FilterMovie
        filterTitle={filterTitle}
        setFilterTitle={setFilterTitle}
        filterRate={filterRate}
        setFilterRate={setFilterRate}
      />
      <MovieList movies={movies} filterTitle={filterTitle} filterRate={filterRate} />
    </div>
  );
}

export default App