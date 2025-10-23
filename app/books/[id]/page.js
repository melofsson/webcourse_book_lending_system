import Link from "next/link";
import { Suspense } from "react";


export default async function BookDetailPage({params}) {
    const bookParams = await params
    const book = await prisma.book.findUnique({
        where: { id: bookParams.id },
    });

    if (!book) {
        return (
            <div className="">
                <h1>Bok hittades inte</h1>
                <Link href="/books">Tillbaks till böckerna</Link>
            </div>
        );
    }

    return (
        <div className="container">
      <Link href="/books" className="back-link">
        ← Tillbaka till alla böcker
      </Link>
      
      <div className="book-detail">
    
        <div className="book-detail-image">
          <img src={book.coverImage} alt={book.title} />
        </div>
        
        <div className="book-detail-info">
          <h1>{book.title}</h1>
          <p className="author">av {book.author}</p>
          <p className="isbn">ISBN: {book.isbn}</p>
          
          <div className="description">
            <h3>Beskrivning</h3>
            <p>{book.description}</p>
          </div>
          
          <div className="status">
            <span className={book.available ? 'available' : 'unavailable'}>
              {book.available ? '✓ Tillgänglig för lån' : '✗ Utlånad'}
            </span>
          </div>
          
          {book.available && (
            <Link href={`/books/borrow?bookId=${bookParams.id}&step=1`}
                className="borrow-button">
                Låna bok
            </Link>
          )}
        </div>
      </div>
    </div>
    )
}