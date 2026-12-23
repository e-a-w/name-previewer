import NameCard from './NameCard';

const NameGrid = ({ firstNames, middleNames, searchTerm }) => {
  const sortNames = (a, b) => a.name > b.name ? 1 : -1;
  const combinations = () => { 
    return firstNames
      .sort(sortNames)
      .map(firstName => {
        return ({
          firstName,
          list: middleNames.sort(sortNames).map(middleName => `${firstName.name} ${middleName.name}`)
        })
      })
  }

  return (
    <section className="w-full flex flex-wrap gap-5 justify-center">
      {
        combinations().map(name => <NameCard name={name} searchTerm={searchTerm} />)
      }
    </section>
)
}

export default NameGrid