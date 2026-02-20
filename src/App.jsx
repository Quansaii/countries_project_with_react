import { useState, useEffect } from 'react'
import { CreateCountryCard } from './Country';
import './App.css'

function App() {

  const [country, setCountry] = useState(null);
  const [query, setQuery] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [isError, setIsError] = useState(false);

  const searchCountry = () => {
    if (inputValue.trim()) {
      setQuery(inputValue); 
    }
  };

  useEffect(()=>{
    if (!query) return;

    const fetchData = async ()=>{
      try{
        setIsError(false);

        const url = `https://restcountries.com/v3.1/name/${query}`;
        const response = await fetch(url);

        if(!response.ok) throw new Error;

        const data = await response.json();

        setCountry(data[0])
      }
      catch(error){
        setIsError(true);
        setCountry(null);
      }
    }

    fetchData();
  }, [query])
  const currencyArray = Object.values(country?.currencies || {});
  const firstCurrency = currencyArray[0];

  const currencyName = firstCurrency?.name;
  const currencySymbol = firstCurrency?.symbol;




 return (
    <div className="container">
      <div className="search">
        <input 
          type="text" 
          className='search-input' 
          placeholder='Enter a country'
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button className='search-btn' onClick={searchCountry}>
          <svg xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 24 24">
            <path fill="#fff" fillRule="evenodd" d="M11 2a9 9 0 1 0 5.618 16.032l3.675 3.675a1 1 0 0 0 1.414-1.414l-3.675-3.675A9 9 0 0 0 11 2m-6 9a6 6 0 1 1 12 0a6 6 0 0 1-12 0" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      {country ? (
        <CreateCountryCard 
          key={country.cca3} 
          name={country.name} 
          flag={country.flags?.png}
          region={country.region}
          subregion={country.subregion}
          capital={country.capital?.[0]}
          currenciesName={currencyName}
          currenciesSymbol={currencySymbol}
          area={country.area}
          population={country.population}
          googleMaps={country.maps?.googleMaps}
        />
      ) : isError ? (
        <p className='notFound'>Страна не найдена</p>
      ) : (
        <></>
      )}
    </div>
  );
}

export default App
