/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from 'react';
import AuthorForm from '../create/AuthorForm';

interface Author {
    id?: number;
    birthDate: string;
    name: string;
    description: string;
    image: string;
}

export default function Author() {

    const [authors, setAuthors] = useState<Author[]>([]);

    useEffect(() => {
        fetch('http://127.0.0.1:8080/api/authors')
            .then(res => res.json())
            .then(data => setAuthors(data))
            .catch(err => console.error(err));
    }, []);

    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState<Author | null>(null);
    const [form, setForm] = useState<Author>({
        birthDate: '',
        name: '',
        description: '',
        image: ''
    });
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    function openEdit(author: Author) {
        setSelected(author);
        setForm({
            id: author.id,
            birthDate: author.birthDate,
            name: author.name,
            description: author.description,
            image: author.image
        });
        setIsOpen(true);
        setError(null);
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        const { name, value } = e.target;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        setForm((prev: any) => ({ ...prev, [name]: value }));
    }

    function closeModal() {
        setIsOpen(false);
        setSelected(null);
        setError(null);
        setForm({
            birthDate: '',
            name: '',
            description: '',
            image: ''
        });
    }

    async function handleSave(e: React.FormEvent) {
        e.preventDefault();
        if (!form.id) {setError("Invalid author ID"); return;};

        setSaving(true);
        setError(null);
        try {
            const res = await fetch(`http://127.0.0.1:8080/api/authors/${form.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    birthDate: form.birthDate,
                    name: form.name,
                    description: form.description,
                    image: form.image
                })
            });
            if (!res.ok) throw new Error('Failed to update author');

            setAuthors((prev) => prev.map(a => a.id === form.id ? { ...a, ...form } : a));
            closeModal();
        } catch (err: unknown) {
            setError((err as Error).message ?? "An error occurred");
        } finally {
            setSaving(false);
        }

    }

    useEffect(() => {
        function onKeyDown(e: KeyboardEvent) {
            if (e.key === 'Escape' && isOpen) {
                closeModal();
            }
        }
        if (isOpen) {
            window.addEventListener('keydown', onKeyDown);
        }
        return () => window.removeEventListener('keydown', onKeyDown);
        
    },  [isOpen]);

    const [deleting, setDeleting] = useState<number | null>(null);

    async function handleDelete(id?: number) {
        if (!form.id) {setError("Invalid author ID"); return;};
        const confirm = window.confirm("Are you sure you want to delete this author?");
        if (!confirm) return;

        if (typeof id === "number") {
            setDeleting(id);
        } else {
            setDeleting(null);
        }
        setError(null);

        try {
            const res = await fetch(`http://127.0.0.1:8080/api/authors/${id}`, {
                method: 'DELETE'
            });
            if (!res.ok) throw new Error('Failed to delete author');

            setAuthors((prev) => prev.filter(a => a.id !== id));
        } catch (err: unknown) {
            setError((err as Error).message ?? "An error occurred");
        } finally {
            setDeleting(null);
        }

    }

    return (
        <div className='grid grid-cols-6 md:grid-cols-2 lg:grid-cols-4 gap-4'>
            {authors.map((author) => (
                <div key={author.id} className='border rounded-lg shadow-lg overflow-hidden max-w-sm'>
                    <img
                        src={author.image}
                        alt={`Imagen para ${author.name}`}
                        width={500}
                        height={300}
                        className="w-full h-120 object-cover"
                        loading="lazy"
                    />
                    <div className="p-4">
                        <h3 className="text-2xl font-bold mb-2">{author.name}</h3>
                        <p className="text-gray-700">{author.description}</p>
                        <button onClick={() => openEdit(author)} className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Editar</button>
                        <button onClick={() => handleDelete(author.id)} disabled={deleting === author.id} className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 ml-2">
                            {deleting === author.id ? 'Eliminando...' : 'Eliminar'}
                        </button>
                    </div>
                </div>
            ))}

            {isOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
                        <h2 className="text-xl font-bold mb-4">Edit Author</h2>
                        <form onSubmit={handleSave} className="max-w-md mx-auto p-4 border rounded">
                            <div className="mb-4">
                                <label className="block font-medium">Name</label>
                                <input
                                    type="text"
                                    className="border rounded w-full p-2"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Author Name"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block font-medium">Birth Date</label>
                                <input
                                    type="date"
                                    className="border rounded w-full p-2"
                                    name="birthDate"
                                    value={form.birthDate}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block font-medium">Description</label>
                                <textarea
                                    className="border rounded w-full p-2"
                                    name="description"
                                    value={form.description}
                                    onChange={handleChange}
                                    rows={2}
                                    placeholder="Author Description"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block font-medium">Image URL</label>
                                <input
                                    className="border rounded w-full p-2"
                                    name="image"
                                    value={form.image}
                                    onChange={handleChange}
                                    placeholder="http://..."
                                />
                                {form.image && (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={form.image} alt="Preview" className="mt-2 w-full h-60 object-cover" loading="lazy" />
                                )}
                            </div>
                            
                            <div>
                                <button type='submit' disabled={saving} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mr-2">
                                    {saving ? 'Saving...' : 'Save Changes'}
                                </button>
                                <button type="button" onClick={closeModal} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
                                    Close
                                </button>
                            </div>
                        </form>
                    </div>
                </div>)}
        </div>

    );
}

