import React from 'react'

export default function EmployeeList({ employees }) {
  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-3">Listado de empleados</h2>
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full table-auto">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left">Nombre</th>
              <th className="px-4 py-2 text-left">DNI</th>
              <th className="px-4 py-2 text-left">Dirección</th>
              <th className="px-4 py-2 text-left">Email</th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-4 py-6 text-center text-gray-500">No hay empleados</td>
              </tr>
            ) : (
              employees.map(emp => (
                <tr key={emp.id} className="border-t">
                  <td className="px-4 py-3">{emp.nombre}</td>
                  <td className="px-4 py-3">{emp.dni}</td>
                  <td className="px-4 py-3">{emp.direccion}</td>
                  <td className="px-4 py-3">{emp.email}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
