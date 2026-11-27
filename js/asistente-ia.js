const API_IA_URL = "https://gimnasio-f7td.onrender.com/Gimnasio/api/ia/generar-plan";

document.getElementById('formIA').addEventListener('submit', async (e) => {
  e.preventDefault();

  const btn = document.getElementById('btnGenerarIA');
  const contenedor = document.getElementById('resultado-ia');

  const payload = {
    edad: parseInt(document.getElementById('iaEdad').value),
    peso: parseFloat(document.getElementById('iaPeso').value),
    altura: parseFloat(document.getElementById('iaAltura').value),
    meta: document.getElementById('iaMeta').value,
    tipoPlan: document.getElementById('iaTipoPlan').value
  };

  btn.disabled = true;
  btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Analizando con IA...';
  contenedor.innerHTML = `
    <div class="text-center py-5">
      <div class="spinner-border text-warning" role="status"></div>
      <p class="text-white mt-3">Nuestra IA está diseñando tu plan personalizado...</p>
    </div>
  `;

  try {
    const res = await fetch(API_IA_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();

    if (res.ok) {
      contenedor.innerHTML = data.recomendacion;
      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: '¡Plan generado con éxito!',
        showConfirmButton: false,
        timer: 2500,
        background: '#1e1e1e',
        color: '#ffffff'
      });
    } else {
      throw new Error(data.mensaje || "Error al generar el plan");
    }
  } catch (error) {
    console.error(error);
    contenedor.innerHTML = '<div class="alert alert-danger bg-dark border-danger text-danger">No se pudo conectar con el servidor de IA. Verifica que Tomcat esté corriendo.</div>';
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: error.message,
      confirmButtonColor: '#ffc107',
      background: '#1e1e1e',
      color: '#ffffff'
    });
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<i class="bi bi-stars me-2"></i>GENERAR PLAN CON IA';
  }
});
