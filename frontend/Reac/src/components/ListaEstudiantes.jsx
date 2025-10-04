import { useState } from "react";

const ListaEstudiantes = () => {
    // Estado para manejar los estudiantes registrados (autoincremental)
    const [estudiantes, setEstudiantes] = useState([]);

    // Estado para el formulario
    const [formData, setFormData] = useState({
        documento: "",
        nombre: "",
        apellido: "",
        telefono: "",
        correo: ""
    });

    // Estado para controlar si estamos editando
    const [editando, setEditando] = useState(false);
    const [estudianteEditandoId, setEstudianteEditandoId] = useState(null);

    // Manejar cambios en los inputs
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    // Registrar nuevo estudiante o actualizar existente
    const handleRegistrar = () => {
        if (formData.documento && formData.nombre && formData.apellido && formData.correo && formData.telefono) {
            if (editando) {
                // Actualizar estudiante existente
                setEstudiantes(prevEstudiantes => 
                    prevEstudiantes.map(estudiante => 
                        estudiante.id === estudianteEditandoId 
                            ? {
                                ...estudiante,
                                documento: formData.documento,
                                nombre: formData.nombre,
                                apellido: formData.apellido,
                                correo: formData.correo,
                                telefono: formData.telefono
                            }
                            : estudiante
                    )
                );
                alert("Estudiante actualizado exitosamente");
                setEditando(false);
                setEstudianteEditandoId(null);
            } else {
                // Crear nuevo estudiante con ID autoincremental
                const nuevoEstudiante = {
                    id: Date.now(), // ID único basado en timestamp
                    documento: formData.documento,
                    nombre: formData.nombre,
                    apellido: formData.apellido,
                    correo: formData.correo,
                    telefono: formData.telefono
                };
                
                // Agregar al final de la lista (autoincremental)
                setEstudiantes(prevEstudiantes => [...prevEstudiantes, nuevoEstudiante]);
                alert("Estudiante registrado exitosamente");
            }
            handleCancelar(); // Limpiar el formulario después de registrar/actualizar
        } else {
            alert("Por favor, complete todos los campos");
        }
    };

    // Limpiar formulario y cancelar edición
    const handleCancelar = () => {
        setFormData({
            documento: "",
            nombre: "",
            apellido: "",
            telefono: "",
            correo: ""
        });
        setEditando(false);
        setEstudianteEditandoId(null);
    };

    // Función para editar estudiante
    const handleEditar = (estudiante) => {
        setFormData({
            documento: estudiante.documento,
            nombre: estudiante.nombre,
            apellido: estudiante.apellido,
            telefono: estudiante.telefono,
            correo: estudiante.correo
        });
        setEditando(true);
        setEstudianteEditandoId(estudiante.id);
    };

    // Eliminar estudiante por ID
    const handleEliminar = (id) => {
        setEstudiantes(prevEstudiantes => prevEstudiantes.filter(estudiante => estudiante.id !== id));
        alert("Estudiante eliminado correctamente");
    };

    return (
        <div style={containerStyle}>
            {/* Formulario */}
            <div style={formContainerStyle}>
                <h2 style={titleStyle}>{editando ? "Editar Estudiante" : "Formulario"}</h2>
                
                <div style={fieldContainerStyle}>
                    <label style={labelStyle}>Documento:</label>
                    <input
                        type="text"
                        name="documento"
                        value={formData.documento}
                        onChange={handleInputChange}
                        style={inputStyle}
                    />
                </div>

                <div style={fieldContainerStyle}>
                    <label style={labelStyle}>Nombre:</label>
                    <input
                        type="text"
                        name="nombre"
                        value={formData.nombre}
                        onChange={handleInputChange}
                        style={inputStyle}
                    />
                </div>

                <div style={fieldContainerStyle}>
                    <label style={labelStyle}>Apellido:</label>
                    <input
                        type="text"
                        name="apellido"
                        value={formData.apellido}
                        onChange={handleInputChange}
                        style={inputStyle}
                    />
                </div>

                <div style={fieldContainerStyle}>
                    <label style={labelStyle}>Teléfono:</label>
                    <input
                        type="text"
                        name="telefono"
                        value={formData.telefono}
                        onChange={handleInputChange}
                        style={inputStyle}
                    />
                </div>

                <div style={fieldContainerStyle}>
                    <label style={labelStyle}>Correo:</label>
                    <input
                        type="email"
                        name="correo"
                        value={formData.correo}
                        onChange={handleInputChange}
                        style={inputStyle}
                    />
                </div>

                <div style={buttonContainerStyle}>
                    <button 
                        onClick={handleRegistrar}
                        style={{...buttonStyle, ...registerButtonStyle}}
                    >
                        {editando ? "Actualizar" : "Registrar"}
                    </button>
                    <button 
                        onClick={handleCancelar}
                        style={{...buttonStyle, ...cancelButtonStyle}}
                    >
                        Cancelar
                    </button>
                </div>
            </div>

            {/* Lista de Estudiantes */}
            <div style={listContainerStyle}>
                <h2 style={titleStyle}>Lista de Estudiantes</h2>
                <p style={countStyle}>Total de estudiantes registrados: {estudiantes.length}</p>
                
                <table style={tableStyle}>
                    <thead>
                        <tr style={headerRowStyle}>
                            <th style={headerCellStyle}>Documento</th>
                            <th style={headerCellStyle}>Nombre</th>
                            <th style={headerCellStyle}>Apellido</th>
                            <th style={headerCellStyle}>Correo</th>
                            <th style={headerCellStyle}>Teléfono</th>
                            <th style={headerCellStyle}>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {estudiantes.map((estudiante) => (
                            <tr key={estudiante.id} style={rowStyle}>
                                <td style={cellStyle}>{estudiante.documento}</td>
                                <td style={cellStyle}>{estudiante.nombre}</td>
                                <td style={cellStyle}>{estudiante.apellido}</td>
                                <td style={cellStyle}>{estudiante.correo}</td>
                                <td style={cellStyle}>{estudiante.telefono}</td>
                                <td style={cellStyle}>
                                    <button 
                                        style={{...actionButtonStyle, ...editButtonStyle}}
                                        onClick={() => handleEditar(estudiante)}
                                    >
                                        Editar
                                    </button>
                                    <button 
                                        style={{...actionButtonStyle, ...deleteButtonStyle}}
                                        onClick={() => handleEliminar(estudiante.id)}
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// Estilos en línea
const containerStyle = {
    display: "flex",
    padding: "20px",
    gap: "30px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f5f5f5",
    minHeight: "100vh"
};

const formContainerStyle = {
    flex: "0 0 400px",
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    height: "fit-content"
};

const listContainerStyle = {
    flex: "1",
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
};

const titleStyle = {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#333",
    textAlign: "center"
};

const fieldContainerStyle = {
    marginBottom: "15px"
};

const labelStyle = {
    display: "block",
    marginBottom: "5px",
    fontWeight: "bold",
    color: "#555"
};

const inputStyle = {
    width: "100%",
    padding: "10px",
    border: "2px solid #ddd",
    borderRadius: "4px",
    fontSize: "14px",
    boxSizing: "border-box"
};

const buttonContainerStyle = {
    marginTop: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
};

const buttonStyle = {
    padding: "12px 20px",
    border: "none",
    borderRadius: "4px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "background-color 0.3s ease"
};

const registerButtonStyle = {
    backgroundColor: "#2e7d32",
    color: "white"
};

const cancelButtonStyle = {
    backgroundColor: "#00acc1",
    color: "white"
    
};

const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px"
};

const headerRowStyle = {
    backgroundColor: "#f0f0f0"
};

const headerCellStyle = {
    padding: "12px",
    textAlign: "left",
    fontWeight: "bold",
    border: "1px solid #ddd",
    backgroundColor: "#f8f8f8",
    color: "black"
};

const rowStyle = {
    borderBottom: "1px solid #ddd"
};

const cellStyle = {
    padding: "10px 12px",
    border: "1px solid #ddd",
    textAlign: "left",
    color: "black"
};

const actionButtonStyle = {
    padding: "5px 10px",
    margin: "2px",
    border: "none",
    borderRadius: "3px",
    fontSize: "12px",
    fontWeight: "bold",
    cursor: "pointer"
};

const editButtonStyle = {
    backgroundColor: "#2196f3",
    color: "white"
};

const deleteButtonStyle = {
    backgroundColor: "#f44336",
    color: "white"
};

const countStyle = {
    fontSize: "14px",
    color: "#666",
    marginBottom: "15px",
    textAlign: "center",
    fontWeight: "bold"
};

export default ListaEstudiantes;
