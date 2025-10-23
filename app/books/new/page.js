import {redirect} from 'next/navigation'
import { prisma } from '@/lib/prisma';

async function createBook(formData) {
    'use server'
        // Extrahera formulärdata
    const title = formData.get('title');
    const author = formData.get('author');
    const isbn = formData.get('isbn');
    const description = formData.get('description');
    const coverImage = formData.get('coverImage');
    
    // Validering
    if (!title || !author || !isbn) {
        throw new Error('Titel, författare och ISBN är obligatoriska');
    }

     try {
       // Spara till databas med Prisma
        await prisma.book.create({
        data: {
            title,
            author,
            isbn,
            description: description || '',
            coverImage: coverImage || 'https://via.placeholder.com/300x400?text=No+Cover',
            available: true,
        },
        });
        console.log('✅ Bok skapad:', title);
    } catch (error) {
        console.error('❌ Fel vid skapande:', error);
        throw new Error('Kunde inte skapa boken. ISBN kanske redan finns?');
    }
    
    // Omdirigera till boklistan efter lyckad skapande
    redirect('/books');
}

export default function NewBookPage() {
  return (
    <div className="container new-book-page">
      <h1>Registrera ny bok</h1>
      
      <form action={createBook} className="book-form">
        <div className="form-group">
          <label htmlFor="title">Titel *</label>
          <input
            type="text"
            id="title"
            name="title"
            required
            placeholder="t.ex. 1984"
            className="form-input"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="author">Författare *</label>
          <input
            type="text"
            id="author"
            name="author"
            required
            placeholder="t.ex. George Orwell"
            className="form-input"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="isbn">ISBN *</label>
          <input
            type="text"
            id="isbn"
            name="isbn"
            required
            placeholder="t.ex. 978-0451524935"
            className="form-input"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="description">Beskrivning</label>
          <textarea
            id="description"
            name="description"
            rows={4}
            placeholder="En kort beskrivning av boken..."
            className="form-input"
          ></textarea>
        </div>
        
        <div className="form-group">
          <label htmlFor="coverImage">Omslag URL</label>
          <input
            type="url"
            id="coverImage"
            name="coverImage"
            placeholder="https://..."
            className="form-input"
          />
        </div>
        
        <div className="form-actions">
          <button type="submit" className="submit-button">
            Spara bok
          </button>
          <a href="/books" className="cancel-link">
            Avbryt
          </a>
        </div>
      </form>
    </div>
  );
}