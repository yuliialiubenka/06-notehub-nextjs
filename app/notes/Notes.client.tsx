'use client';

import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useDebouncedCallback } from 'use-debounce';
import { Toaster } from 'react-hot-toast';
import css from './NotesPage.module.css';
import SearchBox from '@/components/SearchBox/SearchBox';
import Pagination from '@/components/Pagination/Pagination';
import NoteList from '@/components/NoteList/NoteList';
import Modal from '@/components/Modal/Modal';
import NoteForm from '@/components/NoteForm/NoteForm';
import Loader from '@/components/Loader/Loader';
import { fetchNotes } from '@/lib/api';

interface NotesClientProps {
    perPage: number;
}

export default function NotesClient({ perPage }: NotesClientProps) {
    const [page, setPage] = useState(1);
    const [inputValue, setInputValue] = useState('');
    const [search, setSearch] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data, isLoading } = useQuery({
        queryKey: ['notes', page, search],
        queryFn: () => fetchNotes({ page, perPage, search }),
        placeholderData: keepPreviousData,
        throwOnError: true,
    });

    const notes = data?.notes ?? [];
    const totalPages = data?.totalPages ?? 0;

    if (totalPages > 0 && page > totalPages) {
        setPage(totalPages);
    }

    const updateSearch = useDebouncedCallback((value: string) => {
        setSearch(value.trim());
        setPage(1);
    }, 500);

    const handleSearchChange = (value: string) => {
        setInputValue(value);
        updateSearch(value);
    };

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    return (
        <div className={css.app}>
            <header className={css.toolbar}>
                <SearchBox value={inputValue} onChange={handleSearchChange} />
                {totalPages > 1 && (
                    <Pagination pageCount={totalPages} currentPage={page} onPageChange={setPage} />
                )}
                <button className={css.button} onClick={openModal}>
                    Create note +
                </button>
            </header>
            {isLoading && <Loader />}
            {notes.length > 0 && <NoteList notes={notes} />}
            {isModalOpen && (
                <Modal onClose={closeModal}>
                    <NoteForm onClose={closeModal} />
                </Modal>
            )}
            <Toaster position="top-right" />
        </div>
    );
}
