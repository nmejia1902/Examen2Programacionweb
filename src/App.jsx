import React, { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import EmployeeList from './components/EmployeeList'
import EmployeeForm from './components/EmployeeForm'
import { fetchEmployees } from './api'

export default function App() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)

  async function load() {
    try {
      const data = await fetchEmployees()
      setEmployees(data)
    } catch {
      Swal.fire({ icon: 'error', title: 'Error', text: 'No se pudieron cargar los empleados' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  function handleAdded(newEmp) {
    setEmployees(prev => [newEmp, ...prev])
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Examen - Gestión de empleados</h1>

        <EmployeeForm onAdded={handleAdded} />

        {loading
          ? <p className="mt-6 text-center text-gray-500">Cargando empleados...</p>
          : <EmployeeList employees={employees} />}
      </div>
    </div>
  )
}
