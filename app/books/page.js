
import Link from 'next/link'
import { prisma } from '@/lib/prisma';
import SearchBar from '@/components/SearchBar'

export default async function BooksPage({searchParams}) {
    const {q} = await searchParams
    const query = q || "";

        const books = await prisma.book.findMany({
        where: query
        ? {
            OR: [
                { title: { contains: query } },
                { author: { contains: query } },
            ],
            }
        : {},
        orderBy: { createdAt: 'desc' },
    });

    const filteredBooks = query ? books.filter(book => 
        book.title.toLowerCase().includes(query.toLowerCase()) ||
        book.author.toLowerCase().includes(query.toLowerCase())
    )
    : books

    return (
        <div className="container">
            <h1>Alla böcker</h1>
                <Link href="/books/new" className="add-book-button">
            + Lägg till bok
            </Link>
            <SearchBar/>
            <div className="book-grid">
                {
                filteredBooks.map((book => (
                    <Book key={book.id} book={book}/>
                ))) 
                }
            </div>
        </div>
    )    
}

function Book({book}) {
    return (
        <Link href={`/books/${book.id}`}>    
            <div className="book-card">
                <img src={book.coverImage} alt={book.title}/>
                <h3>{book.title}</h3>
                <p>{book.author}</p>
                <span className={book.available ? 'available' : 'unavailable'}>
                    {book.available ? 'Tillgänglig' : 'Utlånad'}
                </span>
            </div>
        </Link>
    )
}
