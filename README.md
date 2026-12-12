# NoteHub

Homework #5 of the React course: the NoteHub app from homework #4 moved to Next.js (App Router). It
has a home page, a notes list with search, pagination, creating and deleting notes, and a details
page for a single note. It works with a personal collection of notes on the
[NoteHub backend](https://notehub-public.goit.study/api/docs).

The `/notes` and `/notes/[id]` pages are rendered on the server: data is prefetched with TanStack
Query and the cache is hydrated on the client.

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, TanStack Query, axios, Formik, Yup, use-debounce,
React Paginate, React Hot Toast, CSS Modules, modern-normalize, ESLint, Prettier. Deployed to
Vercel.

## Getting started

Requires Node.js 24 (LTS).

1. Install dependencies: `npm install`.
2. Get a personal token in the [backend docs](https://notehub-public.goit.study/api/docs)
   (`POST /auth` with your email).
3. Copy `.env.example` to `.env.local` and put the token there:

    ```
    NEXT_PUBLIC_NOTEHUB_TOKEN=your_notehub_token
    ```

    `.env.local` is in `.gitignore` and must never be committed.

4. Start the dev server: `npm run dev` and open [http://localhost:3000](http://localhost:3000).

On Vercel, add `NEXT_PUBLIC_NOTEHUB_TOKEN` in **Project Settings → Environment Variables** before
the first deploy. The variable is embedded at build time, so after changing it, redeploy.

## Scripts

| Command                | What it does                            |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | Start the dev server                    |
| `npm run build`        | Build the production version            |
| `npm start`            | Serve the production build locally      |
| `npm run typecheck`    | Check types                             |
| `npm run lint`         | Check code with ESLint                  |
| `npm run format`       | Format all files with Prettier          |
| `npm run format:check` | Check formatting without changing files |

## Project structure

```
app/
    layout.tsx                  Header, Footer and TanStackProvider for all pages
    page.tsx                    home page
    loading.tsx                 loading message
    globals.css
    notes/
        page.tsx                SSR: prefetch of the notes list and cache hydration
        Notes.client.tsx        notes query, pagination, debounced search, modal state
        NoteDetails.client.tsx  note query by id from useParams, loading and error states
        loading.tsx
        error.tsx               error message for the notes list
        [id]/
            page.tsx            SSR: prefetch of a single note and cache hydration
            loading.tsx
            error.tsx           error message for note details
components/
    TanStackProvider/           QueryClient and QueryClientProvider
    Header/                     navigation to Home and Notes
    Footer/                     developer contacts
    SearchBox/                  controlled search input
    Pagination/                 React Paginate
    ArrowIcon/                  pagination arrows
    NoteList/                   notes list, link to details, delete mutation
    Modal/                      portal modal for any children
    NoteForm/                   Formik + Yup form, create mutation
    Loader/                     loading message
lib/
    api.ts                      fetchNotes, fetchNoteById, createNote, deleteNote and their types
types/
    note.ts                     Note, NoteTag
```

Each component folder has a `.tsx` file and a `.module.css` file with the same name, except
`TanStackProvider`, which renders no markup.
