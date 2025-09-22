"use client";

import { useState } from 'react';



export default function AuthorForm() {
    const [form, setForm] = useState({
        name: '',
        birthDate: '',
        description: '',
        image: ''
    });


    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        setSubmitting(true);

        try{
            const res = await fetch("http://127.0.0.1:8080/api/authors", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });
            if (!res.ok) throw new Error("Failed to create author");

            setForm({
                name: '',
                birthDate: '',
                description: '',
                image: ''
            });

            
        }catch(err: unknown){
            setError((err as Error).message ?? "An error occurred");
        }finally{
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 border rounded">
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <div className="mb-4">
                <label className="block font-medium">Name</label>
                <input
                    className='border rounded w-full p-2'
                    name='name'
                    value={form.name}
                    onChange={handleChange}
                    placeholder='Author Name'
                    required    

                />
            </div>
            <div className="mb-4">
                <label className="block font-medium">Birth Date</label>
                <input
                    type='date'
                    className='border rounded w-full p-2'
                    name='birthDate'
                    value={form.birthDate}
                    onChange={handleChange}
                    required
                />  
            </div>
            <div className="mb-4">
                <label className="block font-medium">Description</label>
                <textarea
                    className='border rounded w-full p-2'
                    name='description'
                    value={form.description}
                    onChange={handleChange}
                    rows={2}
                    placeholder='Author Description'
                    required
                />
            </div>
            <div className="mb-4">
                <label className="block font-medium">Image URL</label>
                <input
                    className='border rounded w-full p-2'
                    name='image'
                    value={form.image}
                    onChange={handleChange}
                    placeholder='http://...'
                    required
                />
                {form.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={form.image} alt="Preview" className="mt-2 w-full h-60 object-cover" loading='lazy'/>
                )}
            </div>  

            <button
                type='submit'
                className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50'
                disabled={submitting}
            >
                {submitting ? 'Submitting...' : 'Create Author'}
            </button>
        </form>
    );
}

    

