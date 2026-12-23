import React from 'react'
import { Card, Typography } from '@heroui/react';
import { Star, TerminalLine } from "@gravity-ui/icons";

const NameCard = ({ name, searchTerm }) => {
  const keepWhenSearched = searchTerm ? name.list.some(n => n.toLowerCase().includes(searchTerm.toLowerCase())) : true;

  if (!keepWhenSearched) { 
    return null;
  }

  return (
    <Card variant="secondary" className="w-full min-w-xs max-w-2xl" key={`fname-${name.firstName.id}`} >
      <Card.Header>
        <div className="flex items-center gap-1">
          <Star className="text-amber-300"/>
          <Card.Title>{name.firstName.name}</Card.Title>
        </div>
      </Card.Header>

      <Card.Content>
        <ol>
          {name.list.map(fullname => {
            if (searchTerm && !fullname.toLowerCase().includes(searchTerm.toLowerCase())) { 
              return null;
            }

            return (
              <li className="flex items-center gap-2 ">
                <TerminalLine className="text-emerald-500" />
                <Typography type="body-sm" key={fullname} >{fullname}</Typography>
              </li>
            )
          })
        }
        </ol>
      </Card.Content>
    </Card>
  )
}

export default NameCard
