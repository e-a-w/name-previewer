import { useState } from 'react'
import { Star, TerminalLine } from "@gravity-ui/icons";
import { Card, Typography, Separator } from '@heroui/react';
import './App.css'

function App() {
  const [firstNames, setFirstNames] = useState([
    { name: "Eric", id: 1 },
    { name: "Jack", id: 2 },
    { name: "Leo", id: 3 },
    { name: "Lucas", id: 4 },
    { name: "Kai", id: 5 },
    { name: "Connor", id: 6 },
    { name: "Henry", id: 7 },
    { name: "Atlas", id: 8 },
  ])
  const [middleNames, setMiddleNames] = useState([
    { name: "Samir", id: 1 },
    { name: "Roshan", id: 2 },
    { name: "Mohan", id: 3 },
    { name: "Rohir", id: 4 },
    { name: "Nikhil", id: 5 },
  ])
  const sortNames = (a, b) => a.name > b.name ? 1 : -1;

  return (
    <main className="w-full h-full p-5 flex flex-wrap flex-col gap-5 justify-center">
      <header>
        <Typography type="h1" align="center">Names</Typography>

      </header>

      <Separator variant="tertiary" />
      
      <section className="flex flex-wrap gap-5 justify-center">
        {
          firstNames.sort(sortNames).map(fname => {
            return (
              <Card className="w-full max-w-2xl" key={fname.id} >
                <Card.Header>
                  <div className="flex items-center gap-1">
                    <Star /><Card.Title>{fname.name}</Card.Title>
                  </div>
                </Card.Header>

                <Card.Content>
                  <Card.Description>
                    <ol>
                    { middleNames.sort(sortNames).map(mname => {
                        return (
                          <li className="flex items-center gap-2 ">
                            <TerminalLine />
                            <Typography type="body-sm" key={`${fname.id}-${mname.id}`} >{fname.name} {mname.name}</Typography>
                          </li>
                        )
                      })
                    }
                    </ol>
                  </Card.Description>
                </Card.Content>
              </Card>
            )
          })
        }
      </section>
    </main>
  )
}

export default App
