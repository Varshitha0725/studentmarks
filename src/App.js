import React, { useState, useMemo } from 'react';
import './App.css';

const App = () => {
  const [students] = useState([
    { id: 1, name: 'Alice Johnson', subject: 'Math', marks: 85, grade: 'B+' },
    { id: 2, name: 'Bob Smith', subject: 'Physics', marks: 92, grade: 'A-' },
    { id: 3, name: 'Carol Davis', subject: 'Chemistry', marks: 78, grade: 'B' },
    { id: 4, name: 'David Wilson', subject: 'Math', marks: 95, grade: 'A' },
    { id: 5, name: 'Eva Brown', subject: 'Physics', marks: 88, grade: 'B+' },
    { id: 6, name: 'Frank Miller', subject: 'Chemistry', marks: 72, grade: 'B-' },
    { id: 7, name: 'Grace Lee', subject: 'Math', marks: 90, grade: 'A-' },
    { id: 8, name: 'Henry Taylor', subject: 'Physics', marks: 83, grade: 'B+' }
  ]);

  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [filters, setFilters] = useState({ name: '', subject: '', minMarks: '' });

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const filteredAndSortedStudents = useMemo(() => {
    let filtered = students.filter(student => 
      student.name.toLowerCase().includes(filters.name.toLowerCase()) &&
      student.subject.toLowerCase().includes(filters.subject.toLowerCase()) &&
      (filters.minMarks === '' || student.marks >= parseInt(filters.minMarks))
    );

    if (sortConfig.key) {
      filtered.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
        if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [students, filters, sortConfig]);

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return '↕️';
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  return (
    <div className="app">
      <h1>Student Marks Table</h1>
      
      <div className="filters">
        <input
          type="text"
          placeholder="Filter by name..."
          value={filters.name}
          onChange={(e) => handleFilterChange('name', e.target.value)}
        />
        <input
          type="text"
          placeholder="Filter by subject..."
          value={filters.subject}
          onChange={(e) => handleFilterChange('subject', e.target.value)}
        />
        <input
          type="number"
          placeholder="Min marks..."
          value={filters.minMarks}
          onChange={(e) => handleFilterChange('minMarks', e.target.value)}
        />
      </div>

      <table className="marks-table">
        <thead>
          <tr>
            <th onClick={() => handleSort('name')}>
              Name {getSortIcon('name')}
            </th>
            <th onClick={() => handleSort('subject')}>
              Subject {getSortIcon('subject')}
            </th>
            <th onClick={() => handleSort('marks')}>
              Marks {getSortIcon('marks')}
            </th>
            <th onClick={() => handleSort('grade')}>
              Grade {getSortIcon('grade')}
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredAndSortedStudents.map(student => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.subject}</td>
              <td>{student.marks}</td>
              <td>{student.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <div className="results-count">
        Showing {filteredAndSortedStudents.length} of {students.length} students
      </div>
    </div>
  );
};

export default App;