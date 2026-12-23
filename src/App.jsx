import { useState } from 'react'
import { Separator, Label, SearchField } from '@heroui/react';
import Header from './components/Header';
import NameGrid from './components/NameGrid';
import './App.css'

const FIRST_NAMES =[
  { name: "Eric", id: 1 },
  { name: "Jack", id: 2 },
  { name: "Leo", id: 3 },
  { name: "Lucas", id: 4 },
  { name: "Kai", id: 5 },
  { name: "Connor", id: 6 },
  { name: "Henry", id: 7 },
  { name: "Atlas", id: 8 },
]
const MIDDLE_NAMES = [
  { name: "Samir", id: 1 },
  { name: "Roshan", id: 2 },
  { name: "Mohan", id: 3 },
  { name: "Rohir", id: 4 },
  { name: "Nikhil", id: 5 },
]

function App() {
  const [firstNames, setFirstNames] = useState([...FIRST_NAMES])
  const [middleNames, setMiddleNames] = useState([...MIDDLE_NAMES])
  const [searchTerm, setSearchTerm] = useState(null)

  return (
    <main className="w-full h-full p-5 flex flex-wrap flex-col gap-5 justify-center items-center">
      <Header />

      <SearchField className="w-full max-w-2xl" name="search" value={searchTerm} onChange={setSearchTerm}>
        <Label>Filter</Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input placeholder="filter names..." />
          <SearchField.ClearButton />
        </SearchField.Group>
      </SearchField>

      <Separator variant="tertiary" />
      
      <NameGrid firstNames={firstNames} middleNames={middleNames} searchTerm={searchTerm} />
    </main>
  )
}

export default App
