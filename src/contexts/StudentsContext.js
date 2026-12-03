import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { INITIAL_STUDENTS } from '../data/demoData';

const StudentsContext = createContext(null);
const STUDENTS_KEY = '@studenthub/students_v1';

export function StudentsProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function loadStudents() {
      try {
        const stored = await AsyncStorage.getItem(STUDENTS_KEY);
        const parsed = stored ? JSON.parse(stored) : INITIAL_STUDENTS;
        if (active) setStudents(Array.isArray(parsed) ? parsed : INITIAL_STUDENTS);
        if (!stored) await AsyncStorage.setItem(STUDENTS_KEY, JSON.stringify(INITIAL_STUDENTS));
      } catch (error) {
        console.warn('Data siswa gagal dimuat, memakai data awal:', error);
        if (active) setStudents(INITIAL_STUDENTS);
      } finally {
        if (active) setLoading(false);
      }
    }
    loadStudents();
    return () => { active = false; };
  }, []);

  const persist = async (nextStudents) => {
    setStudents(nextStudents);
    await AsyncStorage.setItem(STUDENTS_KEY, JSON.stringify(nextStudents));
  };

  const addStudent = async (data) => {
    const newStudent = { ...data, id: `STD${Date.now()}` };
    await persist([newStudent, ...students]);
    return newStudent;
  };

  const updateStudent = async (id, data) => {
    const next = students.map((student) => student.id === id ? { ...student, ...data, id } : student);
    await persist(next);
  };

  const deleteStudent = async (id) => {
    await persist(students.filter((student) => student.id !== id));
  };

  const value = useMemo(
    () => ({ students, loading, addStudent, updateStudent, deleteStudent }),
    [students, loading]
  );

  return <StudentsContext.Provider value={value}>{children}</StudentsContext.Provider>;
}

export function useStudents() {
  const context = useContext(StudentsContext);
  if (!context) throw new Error('useStudents harus digunakan di dalam StudentsProvider');
  return context;
}
