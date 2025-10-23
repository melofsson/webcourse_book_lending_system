'use client'

import {useRouter, useSearchParams} from 'next/navigation'
import {useEffect, useState} from 'react'

export default function SearchBar() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [search, setSearch] = useState(searchParams.get('q') || '');

  
    useEffect(() => {
        const params = new URLSearchParams();
            if (search) {
                params.set('q', search)
            }
            router.push(`/books?${params.toString()}`);
    }, [search])

    return (
        <form className="search-form">
            <input 
                type="text" 
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder='Sök böcker...'
                className="search-input"
            />
        </form>
    )
}