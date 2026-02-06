export const mockClasses = [
    { id: 1, name: 'Class 1', section: 'A', classTeacher: 'Sarah Wilson', totalStudents: 35, room: '101' },
    { id: 2, name: 'Class 2', section: 'A', classTeacher: 'Michael Brown', totalStudents: 32, room: '102' },
    { id: 3, name: 'Class 3', section: 'A', classTeacher: 'Emily Davis', totalStudents: 30, room: '103' },
    { id: 4, name: 'Class 4', section: 'A', classTeacher: 'David Miller', totalStudents: 34, room: '104' },
    { id: 5, name: 'Class 5', section: 'A', classTeacher: 'James Wilson', totalStudents: 36, room: '105' },
    { id: 6, name: 'Class 6', section: 'A', classTeacher: 'Robert Anderson', totalStudents: 30, room: '201' },
    { id: 7, name: 'Class 7', section: 'A', classTeacher: 'Jennifer Martin', totalStudents: 28, room: '202' },
    { id: 8, name: 'Class 8', section: 'A', classTeacher: 'William White', totalStudents: 32, room: '203' },
    { id: 9, name: 'Class 9', section: 'A', classTeacher: 'Elizabeth Taylor', totalStudents: 30, room: '301' },
    { id: 10, name: 'Class 10', section: 'A', classTeacher: 'John Smith', totalStudents: 35, room: '302' },
];

export const mockSubjects = [
    { id: 1, name: 'Mathematics', code: 'MATH101', type: 'Core', classes: ['1-10'] },
    { id: 2, name: 'English', code: 'ENG101', type: 'Core', classes: ['1-10'] },
    { id: 3, name: 'Science', code: 'SCI101', type: 'Core', classes: ['1-8'] },
    { id: 4, name: 'Physics', code: 'PHY101', type: 'Core', classes: ['9-10'] },
    { id: 5, name: 'Chemistry', code: 'CHEM101', type: 'Core', classes: ['9-10'] },
    { id: 6, name: 'Biology', code: 'BIO101', type: 'Core', classes: ['9-10'] },
    { id: 7, name: 'History', code: 'HIST101', type: 'Elective', classes: ['6-10'] },
    { id: 8, name: 'Geography', code: 'GEO101', type: 'Elective', classes: ['6-10'] },
    { id: 9, name: 'Computer Science', code: 'CS101', type: 'Lab', classes: ['4-10'] },
    { id: 10, name: 'Arts', code: 'ART101', type: 'Activity', classes: ['1-8'] },
];

export const mockRoutine = [
    {
        day: 'Monday',
        periods: [
            { time: '09:00 - 09:45', subject: 'Mathematics', teacher: 'Sarah Wilson', class: 'Class 10' },
            { time: '09:45 - 10:30', subject: 'English', teacher: 'Michael Brown', class: 'Class 10' },
            { time: '10:30 - 11:15', subject: 'Physics', teacher: 'David Miller', class: 'Class 10' },
            { time: '11:15 - 12:00', subject: 'Chemistry', teacher: 'James Wilson', class: 'Class 10' },
            { time: '12:00 - 12:45', subject: 'Break', teacher: '-', class: '-' },
            { time: '12:45 - 01:30', subject: 'Computer Sci', teacher: 'Robert Anderson', class: 'Class 10' },
        ]
    },
    {
        day: 'Tuesday',
        periods: [
            { time: '09:00 - 09:45', subject: 'English', teacher: 'Michael Brown', class: 'Class 10' },
            { time: '09:45 - 10:30', subject: 'Mathematics', teacher: 'Sarah Wilson', class: 'Class 10' },
            { time: '10:30 - 11:15', subject: 'Biology', teacher: 'Elizabeth Taylor', class: 'Class 10' },
            { time: '11:15 - 12:00', subject: 'History', teacher: 'Jennifer Martin', class: 'Class 10' },
            { time: '12:00 - 12:45', subject: 'Break', teacher: '-', class: '-' },
            { time: '12:45 - 01:30', subject: 'Sports', teacher: 'Coach Mike', class: 'Class 10' },
        ]
    },
    {
        day: 'Wednesday',
        periods: [
            { time: '09:00 - 09:45', subject: 'Mathematics', teacher: 'Sarah Wilson', class: 'Class 10' },
            { time: '09:45 - 10:30', subject: 'Physics', teacher: 'David Miller', class: 'Class 10' },
            { time: '10:30 - 11:15', subject: 'Chemistry', teacher: 'James Wilson', class: 'Class 10' },
            { time: '11:15 - 12:00', subject: 'English', teacher: 'Michael Brown', class: 'Class 10' },
            { time: '12:00 - 12:45', subject: 'Break', teacher: '-', class: '-' },
            { time: '12:45 - 01:30', subject: 'Library', teacher: 'Mrs. Reading', class: 'Class 10' },
        ]
    },
    {
        day: 'Thursday',
        periods: [
            { time: '09:00 - 09:45', subject: 'Geography', teacher: 'William White', class: 'Class 10' },
            { time: '09:45 - 10:30', subject: 'English', teacher: 'Michael Brown', class: 'Class 10' },
            { time: '10:30 - 11:15', subject: 'Mathematics', teacher: 'Sarah Wilson', class: 'Class 10' },
            { time: '11:15 - 12:00', subject: 'Biology', teacher: 'Elizabeth Taylor', class: 'Class 10' },
            { time: '12:00 - 12:45', subject: 'Break', teacher: '-', class: '-' },
            { time: '12:45 - 01:30', subject: 'Arts', teacher: 'Ms. Creative', class: 'Class 10' },
        ]
    },
    {
        day: 'Friday',
        periods: [
            { time: '09:00 - 09:45', subject: 'Computer Sci', teacher: 'Robert Anderson', class: 'Class 10' },
            { time: '09:45 - 10:30', subject: 'Physics', teacher: 'David Miller', class: 'Class 10' },
            { time: '10:30 - 11:15', subject: 'Chemistry', teacher: 'James Wilson', class: 'Class 10' },
            { time: '11:15 - 12:00', subject: 'Mathematics', teacher: 'Sarah Wilson', class: 'Class 10' },
            { time: '12:00 - 12:45', subject: 'Break', teacher: '-', class: '-' },
            { time: '12:45 - 01:30', subject: 'Club Activity', teacher: 'Various', class: 'Class 10' },
        ]
    },
];
