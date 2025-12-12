import React, { useState } from 'react'
import Swal from 'sweetalert2'
import { createEmployee } from '../api'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function EmployeeForm({ onAdded }) {
  const [form, setForm] = useState({ nombre: '', dni: '', direccion: '', email: '' })
  const [loading, setLoading] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function validate() {
    if (!form.nombre || !form.dni || !form.direccion || !form.email) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Todos los campos son obligatorios' })
      return false
    }
    if (!emailRegex.test(form.email)) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Formato de email inválido' })
      return false
    }
    return true
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    try {
      const created = await createEmployee(form)
      Swal.fire({ icon: 'success', title: 'Éxito', text: 'Empleado creado correctamente' })
      setForm({ nombre: '', dni: '', direccion: '', email: '' })
      if (onAdded) onAdded(created)
    } catch {
      Swal.fire({ icon: 'error', title: 'Error', text: 'No se pudo crear el empleado' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-lg font-medium mb-4">Agregar nuevo empleado</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Nombre</label>
          <input name="nombre" value={form.nombre} onChange={handleChange}
            className="w-full border rounded px-3 py-2" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">DNI</label>
          <input name="dni" value={form.dni} onChange={handleChange}
            className="w-full border rounded px-3 py-2" />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Dirección</label>
          <input name="direccion" value={form.direccion} onChange={handleChange}
            className="w-full border rounded px-3 py-2" />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Email</label>
          <input name="email" value={form.email} onChange={handleChange}
            className="w-full border rounded px-3 py-2" />
        </div>
      </div>

      <button type="submit" disabled={loading}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
        {loading ? 'Guardando...' : 'Guardar empleado'}
      </button>
    </form>
  )
}
