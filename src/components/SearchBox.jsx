// TODO (task 2): a search box that filters the services by name.
//
// Keep the search text in state in App.jsx (the parent), because App also
// needs it to filter the list:
//
//   const [search, setSearch] = useState('')
//
// Pass it down: <SearchBox value={search} onChange={setSearch} />
// Here, render a <label> and an <input> whose value is `value` and whose
// onChange calls onChange(event.target.value).
//
// In App.jsx, filter before you pass the list to ServiceList.
// "braids", "BRAIDS" and "Braids" should all find "Box braids".

export default function SearchBox() {
  return <p className="todo">TODO (task 2): search box.</p>
}
