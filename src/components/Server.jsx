import React, { useEffect, useState } from 'react'
import Client from './Client'
import './style.css'

export default function Server() {
    const [loading, setLoading] = useState(false)
    const [search, setSearch] = useState('Mumbai')
    const [data, setData] = useState()
    const [error, setError] = useState(null)

    async function fetchData(params) {
        try {
            setLoading(true)
            const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${params}&appid=42b62f79be7b9834f863866668cb07e2&units=metric`)
            const info = await res.json()
            if (info.cod === 200) {
                setData(info)
                setError(null)
            } else {
                setError(info.message || "City not found")
                setData(null)
            }
        } catch (error) {
            setError("Something went wrong")
            setData(null)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData(search)
    }, [])

    function handleSearch() {
        fetchData(search)
    }

    function getDateAndTime() {
        return new Date().toLocaleDateString("en-us", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric",
        });
    }

    if (loading) return <p className="loading">Loading...</p>
    if (error) return <p className="error">{error}</p>

    return (
        <div className="weather-container">
            <Client search={search} setSearch={setSearch} handleSearch={handleSearch} />
            {data && (
                <>
                    <h2>{data.name}, {data.sys.country}</h2>
                    <img
                        src={`http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
                        alt={data.weather[0].description}
                        className="weather-icon"
                    />
                    <p className="description">{data.weather[0].description}</p>
                    <p>Temperature: {data.main.temp}°C</p>
                    <p>Feels Like: {data.main.feels_like}°C</p>
                    <p>Humidity: {data.main.humidity}%</p>
                    <p>Min: {data.main.temp_min}°C | Max: {data.main.temp_max}°C</p>
                    <p>Wind: {data.wind.speed} m/s</p>
                    <p className="date">{getDateAndTime()}</p>
                </>
            )}
        </div>
    )
}
