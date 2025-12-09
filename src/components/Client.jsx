import React from 'react'

export default function Client({ search, setSearch, handleSearch }) {
    return (
        <div className="client-container">
            <input
                type="text"
                placeholder="Enter The City Name"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
            />
            <button onClick={handleSearch}>Search</button>
        </div>
    )
}
