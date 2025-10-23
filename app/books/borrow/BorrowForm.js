'use client'

import {useRouter, useSearchParams} from 'next/navigation';
import { useState } from 'react'

export default function BorrowForm({book, currentStep}) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const bookId = searchParams.get('bookId')

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: ''
    })

    const handleNext = () => {
        router.push(`/books/borrow?bookId=${bookId}&step=2`)
    }

     const handleBack = () => {
        router.push(`/books/borrow?bookId=${bookId}&step=1`)
    }

      if (currentStep === '1') {
    return (
      <div className="space-y-6">
        <div className="p-6 border rounded-lg bg-gray-50">
          <h2 className="text-xl font-semibold mb-2">{book.title}</h2>
          <p className="text-gray-600 mb-1">Författare: {book.author}</p>
          <p className="text-gray-600">Genre: {book.genre}</p>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <div className="w-8 h-8 rounded-full bg-blue-500 text-white 
                          flex items-center justify-center font-semibold">
            1
          </div>
          <span className="font-medium">Välj bok</span>
          <div className="h-px flex-1 bg-gray-300" />
          <div className="w-8 h-8 rounded-full bg-gray-300 
                          flex items-center justify-center">
            2
          </div>
          <span>Kontaktuppgifter</span>
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleNext}
            className="px-6 py-2 bg-blue-500 text-white rounded 
                       hover:bg-blue-600"
          >
            Nästa →
          </button>
        </div>
      </div>
    );
  }

  if (currentStep === '2') {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <div className="w-8 h-8 rounded-full bg-green-500 text-white 
                          flex items-center justify-center">
            ✓
          </div>
          <span>Välj bok</span>
          <div className="h-px flex-1 bg-gray-300" />
          <div className="w-8 h-8 rounded-full bg-blue-500 text-white 
                          flex items-center justify-center font-semibold">
            2
          </div>
          <span className="font-medium">Kontaktuppgifter</span>
        </div>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Namn
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({
                ...formData, 
                name: e.target.value
              })}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              E-post
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({
                ...formData, 
                email: e.target.value
              })}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Telefon
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({
                ...formData, 
                phone: e.target.value
              })}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleBack}
              className="px-6 py-2 border rounded hover:bg-gray-50"
            >
              ← Tillbaka
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-2 bg-green-500 text-white 
                         rounded hover:bg-green-600"
            >
              Slutför lån
            </button>
          </div>
        </form>
      </div>
    );
  }

  return null;
}
