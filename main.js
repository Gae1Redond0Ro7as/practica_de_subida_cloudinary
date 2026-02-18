const CLOUD_NAME = "tu_cloud_name";   
const PRESET = "tu_unsigned_preset";   

document.addEventListener("load", () => {
  const dropZone  = document.getElementById("dropZone");
  const fileInput = document.getElementById("fileInput");
  const btnUpload = document.getElementById("btnUpload");
  const preview   = document.getElementById("preview");
  const estado    = document.getElementById("estado");
  const resultado = document.getElementById("resultado");

  dropZone.addEventListener("click", () => {
    fileInput.click();
  });
  fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (!file.type.startsWith("image/")) {
      alert("Por favor selecciona un archivo de imagen");
      return;
    }
    preview.src = URL.createObjectURL(file);
    preview.style.display = "block";
    btnUpload.disabled = false;
    resultado.style.display = "none";
    estado.style.display = "none";
  });
  btnUpload.addEventListener("click", () => {
    const file = fileInput.files[0];
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", PRESET);
    btnUpload.disabled = true;
    dropZone.classList.add("loading");
    estado.style.display = "block";

    fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
      method: "POST",
      body: formData
    })
    .then(response => {
      if (!response.ok) throw new Error("Fallo en la comunicación");
      return response.json();
    })
    .then(data => {
      document.getElementById("imagenSubida").src = data.secure_url;
      document.getElementById("urlImagen").href = data.secure_url;
      resultado.style.display = "block";
      estado.style.display = "none";
      console.log("Imagen subida con exito:", data.secure_url);
    })
    .catch(error => {
      estado.textContent = "Error al subir la imagen";
      console.error("Error detectado:", error);
    })
    .finally(() => {
      btnUpload.disabled = false;
      dropZone.classList.remove("loading");
    });
  });
});