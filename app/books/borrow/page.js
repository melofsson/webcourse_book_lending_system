import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma';
import BorrowForm from './BorrowForm';

export default async function BorrowPage({searchParams}) {

    const params = await searchParams
    const step = params.step || '1'

    if (!params.bookId) {
        notFound();
    }
        // Hämta bokdetaljer
    const book = await prisma.book.findUnique({
        where: { id: params.bookId },
    });

    if (!book) {
        notFound();
    }

    return (
        <div className="max-w-2xl mx-auto p-8">
            <h1 className="text-3xl font-bold mb-6">Låna Bok</h1>
            <BorrowForm book={book} currentStep={step} />
        </div>
    );
    }
        
