Tech Stack:
- Next.js App Router
- React + TypeScript (strict)
- Tailwind CSS
- shadcn/ui
- Redux Toolkit
- TanStack Query
- Axios
- Day.js

Architecture Rules:

1. Feature Based Structure
2. Server Component by default
3. Client Component only when needed
4. No any type allowed
5. Reusable components
6. Separation:
   - API Layer
   - Hooks Layer
   - UI Layer
7. React Query handles server state
8. Redux handles auth & UI state
9. All API must use axios instance
10. Token auto injected interceptor
11. Show loading + error state everywhere
12. Use optimistic update for mutations
13. Clean naming convention
14. No business logic inside component

Folder Structure

src/
│
├── app/
│
├── components/
│   ├── ui/
│   └── shared/
│
├── features/
│   ├── auth/
│   ├── books/
│   ├── loans/
│   ├── review/
│   ├── profile/
│   └── admin/
│
├── lib/
│   ├── axios.ts
│   ├── query-client.ts
│   └── utils.ts
│
├── store/
│   ├── store.ts
│   └── slices/
│
├── hooks/
├── types/
└── constants/

step :
1 ✅ Setup project
2 ✅ Auth
3 ✅ Book List
4 ✅ Book Detail
5 ✅ Borrow Book
6 ✅ Loans
7 ✅ Review
8 ✅ Profile
9 ✅ Admin

Always follow existing folder structure.
Never create random folders.

{
  "email": "admin@library.local",
  "password": "admin123"
}

{
  "email": "siregar83@gmail.com",
  "password": "tes123qw"
}
