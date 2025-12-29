# Expense Tracker Frontend

React application for tracking expenses with filtering, pagination, and summary calculations.

## Architecture Decisions

- **Component Composition**: Small, focused components for better maintainability and reusability
- **Custom Hooks**: Reusable data fetching logic (`useExpenses`, `useSummary`) for separation of concerns
- **API Abstraction**: Centralized API client with error handling and interceptors
- **Responsive Design**: Mobile-friendly UI with CSS Grid and Flexbox
- **Error Handling**: User-friendly error messages and loading states
- **Form Management**: Controlled components with validation

## Tech Stack

- React 18
- Axios (HTTP client)
- CSS3 (no external UI framework for lightweight solution)

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```bash
REACT_APP_API_URL=http://localhost:3001/api
```

3. Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`

## Features

- **Add Expense**: Create new income or expense entries
- **Edit Expense**: Update existing expense entries
- **Delete Expense**: Remove expense entries with confirmation
- **List Expenses**: View all expenses in a paginated table (10 per page)
- **Filter**: Filter by category and date range
- **Summary**: View total income, total expense, and net amount
- **Pagination**: Navigate through pages of expenses
- **Responsive Design**: Works on desktop and mobile devices

## Project Structure

```
src/
├── components/
│   ├── ExpenseForm/        # Add/Edit expense form
│   ├── ExpenseList/        # Main list container
│   ├── ExpenseTable/       # Table display component
│   ├── Filters/            # Filter controls
│   ├── Pagination/         # Pagination controls
│   └── Summary/            # Summary cards
├── hooks/
│   ├── useExpenses.js      # Expense data fetching hook
│   └── useSummary.js       # Summary data fetching hook
├── services/
│   └── api.js              # API client configuration
├── utils/
│   ├── constants.js        # Constants (categories, types)
│   └── formatters.js       # Date and currency formatters
├── App.js                  # Root component
└── index.js                # Entry point
```

## Component Overview

### ExpenseList
Main container component that orchestrates all other components and manages state.

### ExpenseForm
Modal form for adding or editing expenses. Handles form validation and submission.

### ExpenseTable
Displays expenses in a table format with edit and delete actions.

### Filters
Filter controls for category and date range selection.

### Summary
Displays total income, total expense, and net amount cards.

### Pagination
Navigation controls for paginated expense lists.

## API Integration

The frontend communicates with the backend API through the `expenseAPI` service:

- `getAll(params)` - Get paginated expenses with filters
- `getById(id)` - Get a single expense
- `create(data)` - Create a new expense
- `update(id, data)` - Update an expense
- `delete(id)` - Delete an expense
- `getSummary(params)` - Get summary totals
- `getCategories()` - Get all categories

## Environment Variables

- `REACT_APP_API_URL` - Backend API URL (default: http://localhost:3001/api)

## Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App (irreversible)

## Styling

The application uses plain CSS with:
- CSS Grid for layouts
- Flexbox for component alignment
- CSS variables for consistent colors (can be added)
- Responsive breakpoints for mobile support

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)


