
interface movieProps {
  movLSearch:  string;

}
function Search({ movLSearch } : movieProps ) {
  return <div className="search">
    <div>
      <img src="search.svg" alt="search" />
      <input type="text" placeholder=" Search through Thpusands of Movies" />
      value={movLSearch}
    </div>
  </div>;
}

export default Search;
