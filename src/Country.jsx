export function CreateCountryCard({
    name,
    flag, 
    region, 
    subregion,
    capital, 
    currenciesName, 
    currenciesSymbol,
    area,
    population,
    googleMaps
}){

    return(
        <>
            <div className="result">
            <div className="leftside">
                <div className="flag">
                <img src={flag} alt="" />
                </div>
                <p className="official-name">Official Country name: {name.official}</p>
                <p className="common-name">Common country name: {name.common}</p>
                <p className="native-official-name">Native country official name: {Object.values(name?.nativeName)[0].official}</p>
                <p className="native-common-name">Native common name: {Object.values(name?.nativeName)[0].common}</p>
            </div>
            <div className="rightside">
                <p className="region">Region: {region}</p>
                <p className="subregion">Subregion: {subregion}</p>
                <p className="capital">Capital: {capital}</p>
                <p className="currencies">Currencies: {currenciesName + " " +currenciesSymbol}</p>
                <p className="area">Area: {area} km2</p>
                <p className="popilation">Population: {population}</p>
                <a href={googleMaps} className='googleMaps'>See on google maps</a>
            </div>
            </div>
        </>
    )
}