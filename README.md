# Smart Campus Analytics Dashboard

Interactive dashboard built with React (Vite) and Recharts for **Web Technology Lab 8 (MC504)**. It analyses student attendance, academic performance and assignment completion from a predefined JSON dataset. There is no backend; all statistics and charts are generated dynamically from the data.

## Features

1. **Dashboard summary cards**: total students, average attendance, average marks and at-risk student count.
2. **Student records**: sortable table showing ID, name, class, attendance, average marks, assignments and status.
3. **Search and filtering**: search by name or ID, filter by class (FY / SY) and by status (Active / Inactive). Click any column header to sort ascending or descending.
4. **Data visualization** (Recharts):
   - Bar chart: average marks by subject
   - Pie chart: student status distribution
   - Scatter chart: attendance vs average marks, with 75% and 40% threshold lines
   - Line chart: student vs class average, per subject
   - Radial gauge: assignment completion
5. **At-risk identification**: a student is at risk if attendance is below 75% or average marks are below 40%. At-risk rows are highlighted in the table and shown as red dots on the scatter chart.
6. **Student details**: select a student from the table or the student picker to see a risk banner, summary cards, subject-wise marks, assignment completion and a comparison with the class average.
7. **Additional feature**: Top Performers leaderboard ranking the top 5 students by average marks, plus a class-to-student drill-down.

## React concepts used

- Functional and reusable components (SummaryCard, chart cards, tables)
- Props for passing data and callbacks between components
- `useState` for filters, search, sorting and selection
- `useEffect` for loading the JSON file
- Event handling and conditional rendering
- Array methods: `map()`, `filter()`, `reduce()`, `sort()`

## Tech stack

- React 19
- Vite
- Recharts

## Dataset

`public/students.json` contains 25 student records (FY and SY). Each record has:

- `id`, `name`, `class`
- `attendance` (percentage)
- `marks` for Data Structures, DBMS, Web Technologies, Linear Algebra and Writing Skills
- `assignments` (`completed` and `total`)
- `status` (Active / Inactive)

## Project structure

```
web/
├── public/
│   └── students.json
└── src/
    ├── components/
    │   ├── charts/
    │   │   ├── BarChartCard.jsx
    │   │   ├── StatusPieCard.jsx
    │   │   ├── ScatterChartCard.jsx
    │   │   ├── LineChartCard.jsx
    │   │   └── AssignmentGaugeCard.jsx
    │   ├── ClassSelector.jsx
    │   ├── Header.jsx
    │   ├── Leaderboard.jsx
    │   ├── SearchFilterBar.jsx
    │   ├── StudentDetails.jsx
    │   ├── StudentPicker.jsx
    │   ├── StudentTable.jsx
    │   ├── SummaryCard.jsx
    │   └── Tabs.jsx
    ├── App.jsx
    ├── App.css
    ├── icons.js
    ├── index.css
    ├── main.jsx
    └── utils.js
```

## How to run

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal (usually http://localhost:5173).

## Screenshots

Add the screenshots here, for example:

- Overall analytics view
- Student list with search and sort
- Student details view

## Future extension

The same app can be connected to a MERN backend by replacing the `fetch("/students.json")` call with a REST API endpoint backed by MongoDB.

## Author

Alisher Sayed, F.Y. MCA Sem I, Roll No. 57, Batch D