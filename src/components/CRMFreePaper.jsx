import React, { useState } from "react";
import { motion } from "framer-motion";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";

// --------------------
// REEMPLAZA AQUÍ CON TU LINK DE GOOGLE SHEETS
const SHEET_URL = "https://script.google.com/macros/s/AKfycbw-wxCXDr2u7JaYAC10DPk1Mt313ACCrKbRXfFBpyY5ErIjA3b-ghK32oeE9a1qm2nKWg/exec";
// --------------------

export default function CRMFreePaper() {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    tipo: "",
    producto: "",
    telefono: "",
    mensaje: "",
  });

  const [registros, setRegistros] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const { nombre, correo, tipo, producto, telefono } = form;
    if (!nombre || !correo || !tipo || !producto || !telefono) {
      alert("Por favor completa todos los campos obligatorios");
      return;
    }

    // Guardar registro en memoria
    setRegistros([...registros, form]);

    // Enviar a Google Sheets
    fetch(SHEET_URL, {
      method: "POST",
      body: JSON.stringify(form),
    })
      .then(() => console.log("Enviado a Google Sheets"))
      .catch((err) => console.error("Error al enviar a Google Sheets", err));

    // Limpiar formulario
    setForm({ nombre: "", correo: "", tipo: "", producto: "", telefono: "", mensaje: "" });
  };

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(registros);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Registros");
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(data, "Registros_CRM_FreePaper.xlsx");
  };

  // Animaciones
  const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f0f4f8",
        display: "flex",
        justifyContent: "center",
        padding: "20px",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          backgroundColor: "#fff",
          borderRadius: "20px",
          boxShadow: "0 15px 30px rgba(0,0,0,0.1)",
          padding: "35px",
          width: "100%",
          maxWidth: "700px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontSize: "2.2rem",
            fontWeight: "700",
            marginBottom: "25px",
            color: "#111827",
          }}
        >
          CRM – FreePaper
        </h1>

        {/* Formulario */}
        <motion.form
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          style={{ display: "grid", gap: "15px" }}
        >
          <motion.input
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Nombre completo *"
            style={inputStyle}
            variants={itemVariants}
          />
          <motion.input
            name="correo"
            value={form.correo}
            onChange={handleChange}
            placeholder="Correo electrónico *"
            style={inputStyle}
            variants={itemVariants}
          />
          <motion.select
            name="tipo"
            value={form.tipo}
            onChange={handleChange}
            style={inputStyle}
            variants={itemVariants}
          >
            <option value="">Tipo de solicitud *</option>
            <option value="consulta">Consulta</option>
            <option value="pedido">Pedido</option>
            <option value="reclamo">Reclamo</option>
          </motion.select>
          <motion.select
            name="producto"
            value={form.producto}
            onChange={handleChange}
            style={inputStyle}
            variants={itemVariants}
          >
            <option value="">Producto de interés *</option>
            <option value="plantas">Plantas</option>
            <option value="carbon">Carbón antihumedad</option>
            <option value="kits">Kits antihumedad</option>
          </motion.select>
          <motion.input
            name="telefono"
            value={form.telefono}
            onChange={handleChange}
            placeholder="Número de teléfono *"
            style={inputStyle}
            variants={itemVariants}
          />
          <motion.textarea
            name="mensaje"
            value={form.mensaje}
            onChange={handleChange}
            placeholder="Mensaje o consulta"
            style={textareaStyle}
            variants={itemVariants}
          />

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={handleSubmit}
            style={saveButtonStyle}
            variants={itemVariants}
          >
            Guardar registro
          </motion.button>
        </motion.form>

        {/* Tabla de registros */}
        {registros.length > 0 && (
          <div style={{ marginTop: "30px" }}>
            <h2 style={{ fontWeight: "600", marginBottom: "10px" }}>Registros guardados</h2>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={thStyle}>Nombre</th>
                  <th style={thStyle}>Correo</th>
                  <th style={thStyle}>Tipo</th>
                  <th style={thStyle}>Producto</th>
                  <th style={thStyle}>Teléfono</th>
                  <th style={thStyle}>Mensaje</th>
                </tr>
              </thead>
              <tbody>
                {registros.map((r, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #ddd" }}>
                    <td style={tdStyle}>{r.nombre}</td>
                    <td style={tdStyle}>{r.correo}</td>
                    <td style={tdStyle}>{r.tipo}</td>
                    <td style={tdStyle}>{r.producto}</td>
                    <td style={tdStyle}>{r.telefono}</td>
                    <td style={tdStyle}>{r.mensaje}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button onClick={exportToExcel} style={exportButtonStyle}>
              Exportar a Excel
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}

// --------------------
// Estilos
const inputStyle = {
  padding: "12px",
  borderRadius: "12px",
  border: "1px solid #d1d5db",
  fontSize: "1rem",
};

const textareaStyle = {
  ...inputStyle,
  resize: "vertical",
  minHeight: "80px",
};

const saveButtonStyle = {
  padding: "14px",
  borderRadius: "12px",
  backgroundColor: "#10b981",
  color: "white",
  fontWeight: "600",
  border: "none",
  cursor: "pointer",
  fontSize: "1rem",
};

const thStyle = { textAlign: "left", padding: "8px", backgroundColor: "#f3f4f6" };
const tdStyle = { padding: "8px" };

const exportButtonStyle = {
  marginTop: "15px",
  padding: "10px 15px",
  backgroundColor: "#3b82f6",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer",
};
